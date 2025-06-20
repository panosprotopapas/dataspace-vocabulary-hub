<?php

namespace SemanticTreehouse\Controller;

use Ampersand\Exception\AtomNotFoundException;
use Ampersand\Exception\InvalidConfigurationException;
use Ampersand\Interfacing\Options;
use Ampersand\Interfacing\ResourceList;
use Ampersand\Log\Logger;
use SemanticTreehouse\EValidator\AbstractValidator;
use SemanticTreehouse\EValidator\Exception\EmptyRuleSetException;
use SemanticTreehouse\EValidator\SchematronSpec;
use SemanticTreehouse\EValidator\Syntax;
use SemanticTreehouse\EValidator\ValidationConfig;
use SemanticTreehouse\EValidator\ClientValidationRequest;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;
use Slim\Http\Request;
use Slim\Http\Response;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;

class ValidatorController extends AbstractController
{
    public function getValidatorInfo(Request $request, Response $response, array $args = []): Response
    {
        // If Access-Token is provided use interface 'EValidatorProjects' that provides all projects
        // Validity of token is checked in middleware. We don't have to take that into account here
        if ($request->hasHeader('Access-Token')) {
            $content = ResourceList::makeFromInterface($this->app->getSession()->getId(), 'EValidatorProjects')
                ->get(Options::INCLUDE_REF_IFCS);
        
        // Otherwise use interface 'EValidatorMessages' that provides session based project access
        } else {
            $content = ResourceList::makeFromInterface($this->app->getSession()->getId(), 'EValidatorMessages')
                ->get(Options::INCLUDE_UI_DATA | Options::INCLUDE_NAV_IFCS | Options::INCLUDE_REF_IFCS);
        }
        
        return $response->withJson(
            [ 'projects' => $content
            , 'maxUploadSize' => ini_get('post_max_size') // use post_max_size instead of upload_max_filesize, because xml data is send as part of the POST body (see POST API below)
            ],
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }

    public function getSchematronObject(Request $request, Response $response, array $args = []): Response
    {
        // Instantiate object
        $schematronObject = $this->app->getModel()->getConceptByLabel('SchematronObject')->makeAtom($args['objectId']);

        // Check if object exists
        if (!$schematronObject->exists()) {
            throw new NotFoundException("Schematron object {$schematronObject->getId()} not found");
        }

        // Get/check if schematron specification content is defined
        $content = $schematronObject->getLinks('content[SchematronObject*CodeBlock]');
        if (empty($content)) {
            throw new NotFoundException("No content found for schematron object {$schematronObject->getId()}");
        }

        // Return data
        $response->getBody()->write($content[0]->tgt()->getId());
        return $response->withHeader('Content-Type', 'text/xml');
    }

    public function getSchematronRulesForSyntax(Request $request, Response $response, array $args = []): Response
    {
        // Input
        $syntaxBindingId = $args['syntaxBindingId'];
        $syntaxBinding = $this->app->getModel()->getConcept('SyntaxBinding')->makeAtom($syntaxBindingId);

        try {
            $schematron = SchematronSpec::createFromMessageSpec($syntaxBinding, true, false);
        } catch (EmptyRuleSetException $e) {
            // Throw BadRequestException to allow the user to see the error message.
            throw new BadRequestException("No business rules defined for syntax binding '{$syntaxBindingId}'. Try excluding business rules check for this syntax binding", previous: $e);
        }

        // Response
        $response->getBody()->write($schematron->getDOMDocument()->saveXML());
        return $response->withHeader('Content-Type', 'text/xml');
    }

    public function getCodelistRulesForSyntax(Request $request, Response $response, array $args = []): Response
    {
        // Input
        $syntaxBindingId = $args['syntaxBindingId'];
        $syntaxBinding = $this->app->getModel()->getConcept('SyntaxBinding')->makeAtom($syntaxBindingId);

        try {
            $schematron = SchematronSpec::createFromMessageSpec($syntaxBinding, false, true);
        } catch (EmptyRuleSetException $e) {
            // Throw 400 to allow the user to see the error message.
            throw new BadRequestException("No codelists defined for syntax binding '{$syntaxBindingId}'. Try excluding codelist check for this syntax binding", previous: $e);
        }

        // Response
        $response->getBody()->write($schematron->getDOMDocument()->saveXML());
        return $response->withHeader('Content-Type', 'text/xml');
    }

    public function getExampleMessageForSyntax(Request $request, Response $response, array $args = []): Response
    {
        // Input
        $syntaxBindingId = $args['syntaxBindingId'];
        $exampleId = $args['exampleId'];

        $xmlContent = ResourceList::makeFromInterface($syntaxBindingId, 'ExampleObject')->one($exampleId)->list('content');

        return $response
            ->write($xmlContent->get(Options::INCLUDE_NOTHING))
            ->withHeader('Content-Type', 'application/xml;charset=utf-8');
    }

    /**
     * @phan-suppress PhanTypeInvalidThrowsIsInterface
     *
     * @throws BadRequestException
     * @throws InvalidConfigurationException
     * @throws ServerErrorException
     * @throws TransportExceptionInterface
     * @throws AtomNotFoundException
     */
    public function validateBodyForSyntax(Request $request, Response $response, array $args = []): Response
    {
        $logger = Logger::getLogger('EVALIDATOR');

        // If you split an empty string, you get back a one-element array with 0 as the key and an empty string for the
        // value. To solve this, just use array_filter() without callback.
        $skipSchematronIds = array_filter(
            explode(',', $request->getQueryParam('skipSchematronIds', ''))
        );
        $validationConfig = new ValidationConfig($this->app->getSettings());
        $syntaxBindingId = $args['syntaxBindingId'];

        $validationRequest = new ClientValidationRequest($syntaxBindingId, $skipSchematronIds, $validationConfig);

        if (! $validationRequest->isEnabled()) {
            throw new BadRequestException("Validator is not enabled for '{$syntaxBindingId}'");
        }

        $syntax = Syntax::tryFrom($validationRequest->syntaxType())
            ?? throw new BadRequestException("Given syntax type ({$validationRequest->syntaxType()}) not supported", 400);

        $validator = new (AbstractValidator::resolveForSyntax($syntax))(
            $validationRequest,
            $validationConfig,
            $logger
        );

        $messageBody = $request->getBody()->getContents();

        $validationResponseData = $validator
            ->validate($messageBody)
            ->toArray();

        return $response->withJson(
            $validationResponseData,
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }
}
