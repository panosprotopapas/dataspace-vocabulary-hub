<?php

namespace SemanticTreehouse\FIT\RDF;

use EasyRdf\Graph;

class RdfGraphHelper
{
    public static function parseGraph(string $content, ?Graph $graph = null): Graph
    {
        if (is_null($graph)) {
            $graph = new \EasyRdf\Graph();
        }

        $max_time = (int) ini_get("max_execution_time");
        set_time_limit(120); // allow 2 min to parse rdf graph

        $graph->parse($content);

        set_time_limit($max_time); // put back timeout setting

        return $graph;
    }
}
