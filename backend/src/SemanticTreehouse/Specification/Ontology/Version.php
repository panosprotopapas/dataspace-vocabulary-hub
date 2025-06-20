<?php

namespace SemanticTreehouse\Specification\Ontology;

use Ampersand\Log\Logger;
use Ampersand\Model;
use EasyRdf\Graph;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;

class Version
{
    protected string $id;
    protected Graph $graph;

    public function getId(): string
    {
        return $this->id;
    }

    public function getGraph(): Graph
    {
        return $this->graph;
    }

    public static function fromId(string $versionId, Model $model): Version
    {
        $versionAtom = $model->getConceptByLabel('OntologyVersion')->makeAtom($versionId);

        if (!$versionAtom->exists()) {
            throw new NotFoundException("Unknown ontology version: '{$versionAtom->getId()}'");
        }

        $links = $versionAtom->getLinks('content[OntologyVersion*HugeContent]');
        if (count($links) > 1) {
            throw new ServerErrorException("Multiple content fields specified for content[OntologyVersion*HugeContent]. This is not possible");
        }

        $version = new self();
        $version->id = $versionAtom->getId();
        
        // Parse content into graph
        $data = '';
        foreach ($links as $link) {
            $data .= $link->tgt()->getId();
        }
        $version->graph = self::makeGraph($version->id, $data);
        
        return $version;
    }

    protected static function makeGraph(string $ontologyVersionId, string $data): Graph
    {
        if ($data === '') {
            return self::emptyOntology();
        }
        $serializedPath = sys_get_temp_dir() . '/' . $ontologyVersionId . '.ser';
        $hashPath = sys_get_temp_dir() . '/' . $ontologyVersionId . '.hash';

        // No hash nor serialization -> parse and serialize graph
        if (!file_exists($serializedPath) || !file_exists($hashPath)) {
            $graph = self::parseGraphData($data);
            $s = serialize($graph);
            $hash = self::getGraphHash($data);
            file_put_contents($serializedPath, $s);
            file_put_contents($hashPath, $hash);
        
        // Hash is broken -> parse and serialize graph
        } elseif (($hash = self::getGraphHash($data)) !== file_get_contents($hashPath)) {
            Logger::getLogger('FIT')->info("Serialization hash broken; cannot reuse serialized content. Recreating graph");
            
            $graph = self::parseGraphData($data);
            $s = serialize($graph);
            file_put_contents($serializedPath, $s);
            file_put_contents($hashPath, $hash);
        
        // Unserialize graph
        } else {
            $s = file_get_contents($serializedPath);
            /** @var \EasyRdf\Graph $graph */
            $graph = unserialize($s);
        }

        return $graph;
    }

    protected static function parseGraphData(string $data): Graph
    {
        $graph = new Graph();
        set_time_limit(120); // allow 2 min to parse rdf graph
        $graph->parse($data);
        set_time_limit(30);
        return $graph;
    }

    protected static function getGraphHash(string $data): string
    {
        return hash('sha256', $data);
    }

    protected static function emptyOntology(): Graph
    {
        $graph = new Graph();
        
        $graph->newBNode(['owl:Ontology'])->addLiteral('rdfs:comment', "No content provided for this ontology");
        $graph->resource('empty', ['owl:Class']); // at least 1 class is needed for WebVOWL to finish loading

        return $graph;
    }
}
