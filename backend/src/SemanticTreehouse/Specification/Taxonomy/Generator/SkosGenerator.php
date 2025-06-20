<?php

namespace SemanticTreehouse\Specification\Taxonomy\Generator;

use Ampersand\AmpersandApp;
use EasyRdf\Graph;
use EasyRdf\RdfNamespace;
use SemanticTreehouse\Specification\Codelist\Codelist;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyVersion;

class SkosGenerator
{
    public static function fromTaxonomyVersion(TaxonomyVersion $taxonomyVersion): Graph
    {
        // Namespaces skos and dc are already in Easy\RdfNamespace::initial_namespaces
        $graph = new Graph($taxonomyVersion->taxonomyURI);
        
        // Add skos:ConceptScheme + info
        $conceptSchemeNode = $graph->resource($taxonomyVersion->taxonomyURI, ['owl:Ontology', 'skos:ConceptScheme']);
        $conceptSchemeNode->addResource('owl:ontologyIri', $taxonomyVersion->taxonomyURI);
        $conceptSchemeNode->addLiteral('dc:title', 'A SKOS based ontology describing the concept scheme ' . $taxonomyVersion->name . '.');
        if (isset($taxonomyVersion->versionURI)) {
            $conceptSchemeNode->addResource('owl:versionIri', $taxonomyVersion->versionURI);
        }
        $conceptSchemeNode->addLiteral('owl:versionInfo', $taxonomyVersion->versionId);
        $conceptSchemeNode->addLiteral('owl:versionInfo', $taxonomyVersion->versionStatus);
        $conceptSchemeNode->addLiteral('skos:prefLabel', $taxonomyVersion->name);
        $conceptSchemeNode->addLiteral('dc:identifier', $taxonomyVersion->id);
        $conceptSchemeNode->addLiteral('dc:description', $taxonomyVersion->description);
        if (isset($taxonomyVersion->predecessorURI)) {
            $conceptSchemeNode->addResource('owl:priorVersion', $taxonomyVersion->predecessorURI);
        }
        if (isset($taxonomyVersion->createdDate)) {
            $conceptSchemeNode->add('dc:created', new \EasyRdf\Literal\Date($taxonomyVersion->createdDate));
        }
        $conceptSchemeNode->addLiteral('dc:creator', $taxonomyVersion->creatorOrgs);

        // Add top level concepts
        foreach ($taxonomyVersion->getTopLevelConcepts() as $concept) {
            $conceptSchemeNode->addResource(
                property: 'skos:hasTopConcept',
                resource2: $taxonomyVersion->taxonomyURI . $concept->localName
            );
        }

        // Add skos:Concept for each concept
        foreach ($taxonomyVersion->concepts as $concept) {
            $conceptNode = $graph->resource($taxonomyVersion->taxonomyURI . $concept->localName, 'skos:Concept');
            $conceptNode->addLiteral('dc:identifier', $concept->localName);
            if (isset($concept->prefLabel)) {
                $conceptNode->addLiteral('skos:prefLabel', $concept->prefLabel);
            }
            $conceptNode->addLiteral('skos:altLabel', $concept->altLabels);
            if (isset($concept->definition)) {
                $conceptNode->addLiteral('skos:definition', $concept->definition);
            }
            if (isset($concept->references)) {
                $conceptNode->addResource('rdfs:seeAlso', $concept->references);
            }
            foreach ($concept->notes as $note) {
                $conceptNode->addLiteral('skos:note', $note);
            }
            foreach ((array) $concept->getBroader() as $broaderConcept) {
                $conceptNode->addResource('skos:broader', $broaderConcept->getUri());
            }
            // Add concepts to conceptscheme
            $conceptNode->addResource('skos:inScheme', $conceptSchemeNode);
        }

        return $graph;
    }

    public static function fromCodelist(Codelist $codelist, AmpersandApp $app): Graph
    {
        $uri = $app->getSettings()->get('global.serverURL') . "/codelist/{$codelist->id}#";

        RdfNamespace::set('list', $uri);

        $graph = new Graph($uri);

        // Add skos:ConceptScheme + info
        $scheme = $graph->resource($uri, ['skos:ConceptScheme']);
        $scheme->addLiteral('skos:prefLabel', $codelist->name);
        $scheme->addLiteral('dc:identifier', $codelist->id);
        $scheme->addLiteral('skos:note', $codelist->note);
        
        // Add skos:Concept for each codelist entry
        foreach ($codelist->getCodelistEntries(true) as $entry) {
            $concept = $graph->resource($uri . ($entry->code ?? $entry->id), ['skos:Concept']);
            $concept->addResource('skos:inScheme', $scheme);
            $concept->addLiteral('dc:identifier', $entry->code);
            $concept->addLiteral('skos:definition', $entry->description);

            foreach ($entry->notes as $note) {
                $concept->addLiteral('skos:note', $note);
            }
        }

        return $graph;
    }
}
