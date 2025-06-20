<?php

namespace SemanticTreehouse\DCAT;

use EasyRdf\Format;
use PHP_DCAT_AP\DCAT\Document;
use PHP_DCAT_AP\DCAT\Distribution;
use PHP_DCAT_AP\DCAT\MediaType;
use PHP_DCAT_AP\DCAT\FileFormat;
use SemanticTreehouse\Exception\UnsupportedException;
use SemanticTreehouse\Specification\SpecVersion;
use SemanticTreehouse\Specification\SpecType;

class DistributionFactory
{
    public const MESSAGE_API_PREFIX = '/api/v1/fit/message/';
    public const TAXONOMY_API_PREFIX = '/api/v1/taxonomy/Entities/version/';
    // ONTOLOGY asks for ontology id ontology AND version id, but placeholder - is enough.
    public const ONTOLOGY_API_PREFIX = '/api/v1/specification/ontology/-/version/';
    // For message models:
    public const TYPE_TO_URL_SUFFIX = [
        'xsd' => '/xml/schema?style=doll',
        'json-schema-json' => '/json/schema?format=json',
        'json-schema-yaml' => '/json/schema?format=yaml',
        'oas-json' => '/openapi?format=json',
        'oas-yaml' => '/openapi?format=yaml',
        'rdf-shacl-ttl' => '/rdf/shacl?format=ttl',
        'taxonomy-ttl' => '/export/skos?format=ttl',
        'excel' => '/tree?format=xlsx',
    ];

    /**
     * Returns a set of distributions for each of the types of specs in STH.
     *
     * @return Distribution[]
     */
    public static function distributionsFrom(SpecVersion $modelVersion, string $environmentURL): array
    {
        $baseUri = $modelVersion->getUri($environmentURL);

        return match ($modelVersion->model->specType) {
            SpecType::Ontology                  => self::fromOntology($baseUri, $environmentURL, $modelVersion),
            SpecType::MessageModel              => self::fromMessage($baseUri, $environmentURL, $modelVersion),
            SpecType::Taxonomy                  => self::fromTaxonomy($baseUri, $environmentURL, $modelVersion),
            SpecType::JsonSchemaSpecification   => self::fromJsonSchemaSpecification($baseUri, $environmentURL, $modelVersion),
            SpecType::TechnicalStandard, // Intentional fallthrough here.
            SpecType::ExternalSpec              => self::fromSpecification($baseUri, $environmentURL, $modelVersion), // @phan-suppress-current-line PhanTypeMismatchArgumentNullable
            default => throw new UnsupportedException("Unknown specification type '{$modelVersion->model->specType->name}'"),
        };
    }

    public static function fromTaxonomy(string $baseUri, string $rootUrl, SpecVersion $modelVersion): array
    {
        return [
            new Distribution(
                uri: $baseUri . "/distributions/taxonomy-ttl",
                properties: [
                    'title'         => ['SKOS TTL distribution for ' . $modelVersion->getNameAndVersion()],
                    'description'   => ['Distribution of type SKOS Taxonomy (Turtle syntax) for STH Taxonomy ' . $modelVersion->getNameAndVersion()],
                    'accessURL'     => [new Document(uri: $rootUrl . self::TAXONOMY_API_PREFIX . $modelVersion->id . self::TYPE_TO_URL_SUFFIX['taxonomy-ttl'])],
                    'downloadURL'   => [new Document(uri: $rootUrl . self::TAXONOMY_API_PREFIX . $modelVersion->id . self::TYPE_TO_URL_SUFFIX['taxonomy-ttl'])],
                    'format'        => FileFormat::RDF_TURTLE(),
                    'mediaType'     => MediaType::TURTLE()
                ]
            )
        ];
    }

    public static function fromOntology(string $baseUri, string $rootUrl, SpecVersion $modelVersion): array
    {
        $supportedFormats = [
            // [
            //     'easyrdfFormat' => Format::getFormat('jsonld'),
            //     'dcatFormat' => FileFormat::,
            //     'dcatMediaType' => MediaType::JSON(),
            // ],
            [
                'easyrdfFormat' => Format::getFormat('turtle'),
                'dcatFormat' => FileFormat::RDF_TURTLE(),
                'dcatMediaType' => MediaType::TURTLE(),
            ],
            [
                'easyrdfFormat' => Format::getFormat('rdfxml'),
                'dcatFormat' => FileFormat::RDF_XML(),
                'dcatMediaType' => MediaType::XML(),
            ],
        ];

        $distributions = [];
        foreach ($supportedFormats as $format) {
            $document = new Document(
                uri: $rootUrl . self::ONTOLOGY_API_PREFIX . $modelVersion->id . "?format=" . $format['easyrdfFormat']->getName()
            );
            
            $distributions[] = new Distribution(
                uri: $baseUri . "/distributions/ontology-" . $format['easyrdfFormat']->getDefaultExtension(),
                properties: [
                    'title'         => ['Ontology distribution for ' . $modelVersion->getNameAndVersion()],
                    'accessURL'     => [$document],
                    'downloadURL'   => [$document],
                    'format'        => $format['dcatFormat'],
                    'mediaType'     => $format['dcatMediaType'],
                ]
            );
        }

        return $distributions;
    }

    public static function fromJsonSchemaSpecification(string $baseUri, string $rootUrl, SpecVersion $modelVersion): array
    {
        $specUrl = $rootUrl . '/api/v1/specification/json-schema-specification/-/version/' . $modelVersion->id;
        return [new Distribution(
            uri: $baseUri . "/distributions/json-schema-json",
            properties: [
                'title'         => ['JSON schema distribution (JSON format) for ' .  $modelVersion->getNameAndVersion()],
                'description'   => ['Distribution of type JSON schema (JSON format) for specification ' .  $modelVersion->getNameAndVersion()],
                'accessURL'     => [new Document(uri: $specUrl)],
                'downloadURL'   => [new Document(uri: $specUrl)],
                'format'        => FileFormat::JSON(),
                'mediaType'     => MediaType::JSON()
            ]
        ), new Distribution(
            uri: $baseUri . "/distributions/json-schema-yaml",
            properties: [
                'title'         => ['JSON schema distribution (YAML format) for ' .  $modelVersion->getNameAndVersion()],
                'description'   => ['Distribution of type JSON schema (YAML format) for specification ' .  $modelVersion->getNameAndVersion()],
                'accessURL'     => [new Document(uri: $specUrl . '?format=yaml')],
                'downloadURL'   => [new Document(uri: $specUrl . '?format=yaml')],
                'format'        => FileFormat::YAML(),
                'mediaType'     => MediaType::YAML()
            ]
        )];
    }

    public static function fromMessage(string $baseUri, string $rootUrl, SpecVersion $modelVersion): array
    {
        $messageId = $modelVersion->rootNode;
        if ($messageId === null) {
            // No root node / message found, so no distributions.
            return [];
        }
        $specVersionTitle = $modelVersion->getNameAndVersion();
        $specUrl = $rootUrl . self::MESSAGE_API_PREFIX . $messageId;
        return [
            new Distribution(
                uri: $baseUri . "/distributions/message-xsd",
                properties: [
                    'title'         => ['XSD schema distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of type XSD for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['xsd'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['xsd'])],
                    'format'        => FileFormat::SCHEMA_XML(),
                    'mediaType'     => MediaType::XML()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-json-schema-json",
                properties: [
                    'title'         => ['JSON schema (JSON format) distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of type JSON schema JSON for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['json-schema-json'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['json-schema-json'])],
                    'format'        => FileFormat::JSON(),
                    'mediaType'     => MediaType::JSON()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-json-schema-yaml",
                properties: [
                    'title'         => ['JSON schema (YAML format) distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of type JSON schema YAML for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['json-schema-yaml'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['json-schema-yaml'])],
                    'format'        => FileFormat::YAML(),
                    'mediaType'     => MediaType::YAML()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-oas-json",
                properties: [
                    'title'         => ['OpenAPI schema JSON distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of type OpenAPI (JSON syntax) for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['oas-json'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['oas-json'])],
                    'format'        => FileFormat::JSON(),
                    'mediaType'     => MediaType::JSON()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-oas-yaml",
                properties: [
                    'title'         => ['OpenAPI schema YAML distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of OpenAPI (YAML syntax) for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['oas-yaml'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['oas-yaml'])],
                    'format'        => FileFormat::YAML(),
                    'mediaType'     => MediaType::YAML()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-rdf-shacl-ttl",
                properties: [
                    'title'         => ['RDF SHACL TTL distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of type RDF SHACL (TTL syntax) for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['rdf-shacl-ttl'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['rdf-shacl-ttl'])],
                    'format'        => FileFormat::RDF_TURTLE(),
                    'mediaType'     => MediaType::TURTLE()
                ]
            ),
            new Distribution(
                uri: $baseUri . "/distributions/message-excel",
                properties: [
                    'title'         => ['Excel distribution for ' . $specVersionTitle],
                    'description'   => ['Distribution of Excel form for specification ' . $specVersionTitle],
                    'accessURL'     => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['excel'])],
                    'downloadURL'   => [new Document(uri: $specUrl . self::TYPE_TO_URL_SUFFIX['excel'])],
                    'format'        => FileFormat::XLSX(),
                    'mediaType'     => MediaType::XLSX(),
                ]
            ),
        ];
    }

    public static function fromSpecification(string $baseUri, string $rootUrl, SpecVersion $modelVersion): array
    {
        return [new Distribution(
            // Note don't add files or links, because they can have different types and that info is not in STH.
            // External spec has linkObjects in relation "externalSpecLinks". Check KS.
            // Technical Specs have nothing extra from spec version.
            uri: $baseUri . "/distributions/{$modelVersion->model->specType->name}",
            properties: [
                'title'         => [$modelVersion->model->specType->name . ' distribution for ' . $modelVersion->getNameAndVersion()],
                'description'   => ['Distribution of type ' . $modelVersion->model->specType->name . ' for specification ' . $modelVersion->getNameAndVersion()],
                'accessURL'     => [new Document(uri: $rootUrl)],
            ]
        )];
    }
}
