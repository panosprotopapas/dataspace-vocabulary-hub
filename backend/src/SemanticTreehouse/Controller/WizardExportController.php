<?php

namespace SemanticTreehouse\Controller;

use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;
use Slim\Http\Request;
use Slim\Http\Response;
use SemanticTreehouse\FIT\JSON\JSchemaGenerator;
use SemanticTreehouse\FIT\JSON\JsonExampleGenerator;
use SemanticTreehouse\FIT\OpenApi\OpenApiGenerator;
use SemanticTreehouse\FIT\RDF\GraphPatternGenerator;
use SemanticTreehouse\FIT\RDF\RdfExampleGenerator;
use SemanticTreehouse\FIT\RDF\RmlGenerator;
use SemanticTreehouse\FIT\RDF\ShaclGenerator;
use SemanticTreehouse\FIT\XML\ExampleGenerator as XMLExampleGenerator;
use SemanticTreehouse\FIT\XML\SchemaGenerator;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Controller\RdfContentTrait;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use Symfony\Component\Yaml\Yaml;

class WizardExportController extends AbstractController
{
    use RdfContentTrait;

    public function getXmlSchema(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];

        // Use the non-optimized 'doll' style as default because it gives less issues
        // For further reference see issue #1218
        $style = (string) $request->getQueryParam('style', 'doll');

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        
        $schema = SchemaGenerator::fromMessageSpecification($msgSpec, $style);
        $schema->formatOutput = true;
        
        return $response
            ->withHeader('Content-Type', 'application/xml')
            ->write($schema->saveXML());
    }

    public function getXmlExample(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];
        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        
        $example = XMLExampleGenerator::fromMessageSpecification($msgSpec);
        $example->formatOutput = true;
        
        return $response
            ->withHeader('Content-Type', 'application/xml')
            ->write($example->saveXML());
    }

    public function getRml(Request $request, Response $response, array $args = []): Response
    {
        // Generate RML specification for message
        $rmlSpec = RmlGenerator::fromMessageSpec(
            msgSpec: MessageSpecification::fromInterfaceData($args['messageId']),
            queryLanguage: $request->getParam('queryLanguage'),
        );
        
        return $this->serializeGraph(
            graph: $rmlSpec->getGraph(),
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "rml-{$rmlSpec->getSpecName()}",
        );
    }

    public function getJsonSchema(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];
        $format = (string) $request->getQueryParam('format', 'yaml');

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        $schema = JSchemaGenerator::fromMessageSpecification($msgSpec);

        switch ($format) {
            case 'json':
                return $response->withJson($schema, 200, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
            case 'yaml':
                // Use json_encode to trigger Schema jsonSerialize method.
                // Then use json_decode to get a PHP object that can be dumped with the Yaml serializer
                $schemaObject = json_decode(json_encode($schema), true);
                return $response->withHeader('Content-Type', 'application/yaml')
                                ->write(Yaml::dump($schemaObject, inline: PHP_INT_MAX, indent: 2));
            default:
                throw new BadRequestException("Unsupported format '{$format}'. Supported are: 'yaml' and 'json'.");
        }
    }

    public function getJsonExample(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];
        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        
        $example = JsonExampleGenerator::fromMessageSpecification($msgSpec);
        
        return $response->withJson(
            $example,
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }

    public function getShacl(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        $shaclGraph = ShaclGenerator::fromMessageSpecification($msgSpec);

        return $this->serializeGraph(
            graph: $shaclGraph->toRdfGraph(),
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "shacl-{$messageId}",
        );
    }

    public function getRdfExample(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        $graph = RdfExampleGenerator::fromMessageSpecification($msgSpec);

        return $this->serializeGraph(
            graph: $graph,
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "rdf-example-{$messageId}",
        );
    }

    public function getGraphPattern(Request $request, Response $response, array $args = []): Response
    {
        $messageId = $args['messageId'];

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        $graphText = GraphPatternGenerator::fromMessageSpecification($msgSpec);

        return $response->withHeader('Content-Type', 'text/plain')->write($graphText);
    }

    /**
     * @throws ServerErrorException
     * @throws NotFoundException
     * @throws BadRequestException
     */
    public function getOpenApiSpecification(Request $request, Response $response, array $args = []): Response
    {
        // For now let's make operations for a single message. Later this points to an interaction spec.
        $messageId = $args['messageId'];

        $msgSpec = MessageSpecification::fromInterfaceData($messageId);
        // Schema
        // TODO YAML Format
        $jsonSchema = JSchemaGenerator::fromMessageSpecification($msgSpec);
        $openApiSpec = OpenApiGenerator::fromMessageSpecification($msgSpec, $jsonSchema);
        $format = (string) $request->getQueryParam('format', 'yaml');
        switch ($format) {
            case 'json':
                $openApiSpecJson = $openApiSpec->jsonSerialize();
                return $response->withJson($openApiSpecJson, 200, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
            case 'yaml':
                $openApiSpecYaml = $openApiSpec->toYaml();
                return $response->withHeader('Content-Type', 'application/yaml')
                                ->write($openApiSpecYaml);
            default:
                throw new BadRequestException("Unsupported format '{$format}'.");
        }
    }
}
