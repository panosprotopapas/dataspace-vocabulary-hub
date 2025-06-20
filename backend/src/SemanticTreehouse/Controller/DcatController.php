<?php

namespace SemanticTreehouse\Controller;

use PHP_DCAT_AP\Serializer\RdfSerializer;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Controller\RdfContentTrait;
use SemanticTreehouse\Core\Project;
use SemanticTreehouse\Exception\AccessDeniedException;
use Slim\Http\Request;
use Slim\Http\Response;
use PHP_DCAT_AP\DCAT\Catalogue;
use PHP_DCAT_AP\DCAT\Agent;
use PHP_DCAT_AP\DCAT\Document;
use Psr\Container\ContainerInterface;

class DcatController extends AbstractController
{
    use RdfContentTrait;

    protected RdfSerializer $dcatSerializer;

    public function __construct(ContainerInterface $container)
    {
        parent::__construct($container);
        
        $this->dcatSerializer = new RdfSerializer();
    }
    
    protected function guard(): void
    {
        // TODO: check access based on INTERFACE roles instead of fixed role
        if (!$this->app->hasRole(['User'])) {
            throw new AccessDeniedException("You do not have the role 'User'");
        }
    }

    /**
     * Export all projects without metadata about the environment
     */
    public function exportProject(Request $request, Response $response, array $args): Response
    {
        $this->guard();
        
        $singleProjectId = $args['projectId'];
        if ($singleProjectId === '-' || $singleProjectId === '') {
            // Ask for all projects.
            $singleProjectId = null;
        }

        $envURL = $this->app->getSettings()->get('global.serverURL');
        $projects = Project::fromInterfaceData(sessionId: $this->app->getSession()->getId(), singleProjectId: $singleProjectId);
        
        $this->dcatSerializer->checkRequiredProperties = $this->paramToBool($request, 'checkRequired', true);

        // Includes call to projects toCatalogue and adding them to graph.
        foreach ($projects as $project) {
            $this->dcatSerializer->addSubject($project->toCatalogue($envURL));
        }

        $projectName = $singleProjectId === null ? "All-Projects" : "Project-{$projects[0]?->name}";
        return $this->serializeGraph(
            graph: $this->dcatSerializer->graph,
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "DCAT-{$projectName}",
        );
    }

    /**
     * Export all projects wrapped in a Catalogue for the environment
     */
    public function exportEnvironment(Request $request, Response $response, array $args): Response
    {
        $this->guard();

        // Determine environment information
        $envURL = $this->app->getSettings()->get('global.serverURL');
        
        // Catalogue that wraps the project catalogues
        $mainCatalogue = new Catalogue(
            uri: $envURL,
            properties: [
                'title'         => ['Master catalogue for STH environment ' . $envURL],
                'description'   => ["This parent catalogue holds all catalogues for the STH environment {$envURL}."],
                'publisher'     => new Agent(uri: $envURL . "/communities/-/", properties: ['name' => [$envURL]]),
                'homepage'      => new Document(uri: $envURL),
                'hasPart'       => array_map(
                    fn (Project $project) => $project->toCatalogue($envURL),
                    Project::fromInterfaceData(
                        sessionId: $this->app->getSession()->getId(),
                        singleProjectId: null
                    )
                ),
            ]
        );

        $this->dcatSerializer->checkRequiredProperties = $this->paramToBool($request, 'checkRequired', true);
        $this->dcatSerializer->addSubject($mainCatalogue);

        return $this->serializeGraph(
            graph: $this->dcatSerializer->graph,
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "DCAT-export",
        );
    }
}
