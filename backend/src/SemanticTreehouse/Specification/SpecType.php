<?php

namespace SemanticTreehouse\Specification;

enum SpecType
{
    case Ontology;
    case JsonSchemaSpecification;
    case MessageModel;
    case ExternalSpec;
    case TechnicalStandard;
    case Taxonomy;
}
