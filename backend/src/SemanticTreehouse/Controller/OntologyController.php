<?php

namespace SemanticTreehouse\Controller;

use DateTimeImmutable;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Controller\RdfContentTrait;
use SemanticTreehouse\Specification\Ontology\Version;
use Slim\Http\Request;
use Slim\Http\Response;
use SemanticTreehouse\Exception\AccessDeniedException;
use SemanticTreehouse\FIT\Wizard\OwlAdapter;
use SemanticTreehouse\OwlApi\AGraph;
use SemanticTreehouse\Specification\Ontology;

class OntologyController extends AbstractController
{
    use RdfContentTrait;
    
    /**
     * Access control checks
     */
    protected function guard(Request $request): void
    {
        // TODO: check access based on INTERFACE roles instead of fixed role
        if ($this->app->hasRole(['User'])) {
            return; // ok!
        } elseif (!is_null($token = $request->getQueryParam('token'))) {
            $token = $this->jwtConf->parser()->parse($token);
            if (
                !$this->jwtConf->validator()->validate(
                    $token,
                    new \Lcobucci\JWT\Validation\Constraint\IssuedBy($this->app->getSettings()->get('global.serverURL')),
                    new \Lcobucci\JWT\Validation\Constraint\SignedWith($this->jwtConf->signer(), $this->jwtConf->signingKey()),
                    new \Lcobucci\JWT\Validation\Constraint\LooseValidAt(new \Lcobucci\Clock\FrozenClock(new DateTimeImmutable()))
                )
            ) {
                throw new AccessDeniedException("Access denied. Token is invalid");
            }
        } else {
            throw new AccessDeniedException("You do not have access to export the ontology specification");
        }
    }

    public function redirectToWebVOWL(Request $request, Response $response, array $args): Response
    {
        $serverUrl = $this->app->getSettings()->get('global.serverURL');

        $now   = new DateTimeImmutable();
        // Create token that gives access for 1 min
        $token = $this->jwtConf->builder()
            ->issuedBy($serverUrl)
            ->issuedAt($now)
            ->expiresAt($now->modify('+1 min'))
            ->getToken($this->jwtConf->signer(), $this->jwtConf->signingKey())
            ->toString();

        $webvowlEndpoint = getenv('STH_WEBVOWL_ENDPOINT');
        if ($webvowlEndpoint === false) {
            // default value
            $webvowlEndpoint = 'https://webvowl.semantic-treehouse.nl';
        }
        $url = "{$webvowlEndpoint}/#iri={$serverUrl}/api/v1/specification/ontology/{$args['ontologyId']}/version/{$args['versionId']}?token={$token}";

        return $response->withRedirect($url, 301);
    }

    public function exportOntologyVersion(Request $request, Response $response, array $args): Response
    {
        $ontologyVersion = Version::fromId($args['versionId'], $this->app->getModel());

        // TODO: explain this statement.. why is shacl prefix set needed here?
        \EasyRdf\RdfNamespace::set('sh', 'http://www.w3.org/ns/shacl#');

        return $this->serializeGraph(
            graph: $ontologyVersion->getGraph(),
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "ontology-{$ontologyVersion->getId()}",
        );
    }
    
    /**
     * Get classDTO for a single ontology
     */
    public function getOntologyClassDTO(Request $request, Response $response, array $args = []): Response
    {
        $ontologyVersion = Ontology\Version::fromId($args['ontologyVersionId'], $this->app->getModel());
        $graph = $ontologyVersion->getGraph();
        $agraph = new AGraph($graph);
        $adapter = OwlAdapter::forOntologyGraph($agraph);
        
        $classUri = base64_decode($args['classUri']);

        return $response->withJson(
            $adapter->getClassDTOForClass($classUri),
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }
}
