<?php

namespace SemanticTreehouse\Controller;

use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Specification\JsonSchema\JsonSchemaSpecificationVersion;
use Slim\Http\Request;
use Slim\Http\Response;
use Symfony\Component\Yaml\Yaml;

class JsonSchemaController extends AbstractController
{
    public function exportJsonSchema(Request $request, Response $response, array $args = []): Response
    {
        $versionAtom = $this->app->getModel()->getConceptByLabel('JsonSchemaSpecVersion')->makeAtom($args['jsonSchemaSpecificationVersionId']);
        $format = (string) $request->getQueryParam('format', 'json');

        $schemaVersion = JsonSchemaSpecificationVersion::getByAtom($versionAtom);
        if ($schemaVersion->isEmpty()) {
            // Specification version exists but no content. This is allowed in the data model, so specific error message.
            throw new BadRequestException("Requested json schema spec version has empty / no content. So can't export.");
        }

        switch ($format) {
            case 'json':
                return $response->withJson($schemaVersion->getJsonSchemaObject(), 200, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)
                                ->withHeader('Content-Disposition', "inline; filename=\"JsonSchema-{$versionAtom->getId()}.schema.json\"");
            case 'yaml':
                // Use json_encode to trigger Schema jsonSerialize method.
                // Then use json_decode to get a PHP object that can be dumped with the Yaml serializer
                $schemaObject = json_decode(json_encode($schemaVersion->getJsonSchemaObject()), true);
                return $response->withHeader('Content-Type', 'application/yaml')
                                ->withHeader('Content-Disposition', "inline; filename=\"JsonSchema-{$versionAtom->getId()}.yaml\"")
                                ->write(Yaml::dump($schemaObject, inline: PHP_INT_MAX, indent: 2));
            default:
                throw new BadRequestException("Unsupported format '{$format}'. Supported are: 'yaml' and 'json'.");
        }
    }
}
