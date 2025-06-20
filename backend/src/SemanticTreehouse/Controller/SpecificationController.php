<?php

namespace SemanticTreehouse\Controller;

use SemanticTreehouse\Controller\AbstractController;
use Slim\Http\Request;
use Slim\Http\Response;

class SpecificationController extends AbstractController
{
    public function getIcon(Request $request, Response $response, array $args): Response
    {
        $spec = $this->app->getModel()->getConcept('Specification')->makeAtom($args['specId']);
        
        if (!$spec->exists()) {
            return $response->withStatus(404, "Specification not found");
        }

        // First check for icon object
        $iconObjects = $spec->getLinks('specIconFileObject[Specification*FileObject]');
        if (!empty($iconObjects)) {
            $iconObject = $iconObjects[0]->tgt();

            return $response->withRedirect(
                "/api/v1/uploads/{$iconObject->getId()}/icon"
            );
        }

        // Check for icon path
        $iconPaths = $spec->getLinks('specIconFile[Specification*FilePath]');
        if (!empty($iconPaths)) {
            $path = $iconPaths[0]->tgt();

            return $response->withRedirect(
                '/' . $path->getId()
            );
        }

        return $response->withStatus(404, "No icon found");
    }
}
