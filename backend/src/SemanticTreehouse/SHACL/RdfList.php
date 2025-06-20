<?php

namespace SemanticTreehouse\SHACL;

use EasyRdf\Graph;
use EasyRdf\Resource;
use SemanticTreehouse\Utils\EasyRdfHelper;

// TODO: replace custom RdfList class when EasyRdf library has a solution for https://github.com/easyrdf/easyrdf/issues/399
abstract class RdfList
{
    public static function make(Graph $graph, array $values): Resource
    {
        if (empty($values)) {
            return $graph->resource('rdf:nil', ['rdf:List']);
        }

        $resource = $graph->newBNode(['rdf:List']);
        EasyRdfHelper::addMaybeResource($resource, 'rdf:first', array_shift($values));
        $resource->addResource('rdf:rest', self::make($graph, $values));

        return $resource;
    }
}
