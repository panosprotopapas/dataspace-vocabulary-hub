<?php

namespace SemanticTreehouse\Controller;

use Ampersand\Core\Population;
use Ampersand\Log\Logger;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Message\TestMessage;
use Slim\Http\Request;
use Slim\Http\Response;
use Ampersand\Misc\Installer;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\SIAM\ProfileData;
use SemanticTreehouse\SIAM\Role;

class AdminController extends AbstractController
{
    public function initialSetup(Request $request, Response $response, array $args): Response
    {
        $this->preventProductionMode();

        // Populates the '__ampersand_model_history__' table
        $this->app->registerCurrentModelVersion();

        // Add initial population
        $ampersandInstaller = new Installer(Logger::getLogger('APPLICATION'));
        $ampersandInstaller->addInitialPopulation($this->app->getModel());
        
        $transaction = $this->app->getCurrentTransaction()->runExecEngine()->close();

        if ($transaction->isRolledBack()) {
            throw new ServerErrorException("Initial population does not satisfy invariant rules. See log files");
        }

        return $response->withStatus(200);
    }

    public function addAdminAccount(Request $request, Response $response, array $args): Response
    {
        $this->preventProductionMode();

        $userId = $request->getQueryParam('emailAddress', '')
            ?: throw new BadRequestException("Field 'emailAddress' was empty or not given");

        // Create new account
        $accountProfile = new ProfileData($userId);
        $accountProfile->setEmail($userId);

        $loginController = new LoginController($this->container);
        $account = $loginController->createNewAccount($userId, $accountProfile);

        // Add all roles
        foreach (Role::cases() as $role) {
            $loginController->addAllowedRole($account, $role);
        }

        $transaction = $this->app->getCurrentTransaction()->runExecEngine()->close();

        if ($transaction->isRolledBack()) {
            throw new ServerErrorException("Newly added admin account does not satisfy invariant rules. See log files");
        }

        return $response
            ->withStatus(200)
            ->withJson(['accountId' => $account->getId()]);
    }

    public function import(Request $request, Response $response, array $args): Response
    {
        $this->requireAdminRole();
        
        $transaction = $this->app->newTransaction();

        $overwrite = $request->getQueryParam('overwrite', false);

        $populationContent = $request->reparseBody()->getParsedBody();
        $population = new Population($this->app->getModel(), Logger::getLogger('IO'));
        $population->loadFromPopulationFile($populationContent);

        // First, delete current relation population if $overwrite is set
        // We don't empty/delete concept population, because that can cascade deletes to other relations
        if ($overwrite) {
            foreach ($population->getRelations() as $relation) {
                $relation->empty();
            }
        }

        $population->import();

        // Commit transaction
        $transaction->runExecEngine()->close();
        if ($transaction->isCommitted()) {
            $this->app->userLog()->notice("Imported successfully");
        }
        
        // Check all process rules that are relevant for the activate roles
        $this->app->checkProcessRules();

        // Return
        return $response->withJson(
            [ 'notifications'         => $this->app->userLog()->getAll()
            , 'invariantRulesHold'    => $transaction->invariantRulesHold()
            , 'isCommitted'           => $transaction->isCommitted()
            ],
            $transaction->isCommitted() ? 200 : 400,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }
    
    public function dispatchTestMessage(Request $request, Response $response, array $args): Response
    {
        $this->requireAdminRole();
        
        /** @var \Symfony\Component\Messenger\MessageBusInterface */
        $messageBus = $this->container->get('messageBus');
        $messageBus->dispatch(new TestMessage('Hello from slimPHP'));

        return $response->withJson('message dispatched', 200);
    }
    
    public function dispatchTestEmail(Request $request, Response $response, array $args): Response
    {
        $this->requireAdminRole();
        
        /** @var \SemanticTreehouse\Utils\EmailGenerator */
        $emailGenerator = $this->container->get('emailGenerator');
        $emailGenerator->testEmail('simon@friendlypixel.nl', 'Simon');

        return $response->withJson('email sent', 200);
    }
}
