<?php

use Ampersand\Event\LinkEvent;
use EasyRdf\Graph;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\OwlApi\AGraph;

/** @var \Ampersand\AmpersandApp $ampersandApp */
global $ampersandApp;

// Register event listener for input validators on Links
$ampersandApp->eventDispatcher()->addListener(LinkEvent::ADDED, function (LinkEvent $event) use ($ampersandApp): void {
    $relation = $event->getLink()->relation();

    // Checks for valid RDF syntax when new ontology version content (i.e. RDF graph) is inserted
    if ($relation === $ampersandApp->getRelation('content[OntologyVersion*HugeContent]')) {
        $graph = new Graph();
        try {
            // Does it parse?
            $graph->parse($event->getLink()->tgt()->getId());

            // Test if it can be used a STH AGraph
            $aGraph = new AGraph($graph);
        } catch (Exception $e) {
            throw new BadRequestException($e->getMessage(), previous: $e);
        }
        return;
    }

    // Checks for valid JSON Schema when json content is inserted
    if ($relation === $ampersandApp->getRelation('localContent[JsonSchemaSpecVersion*HugeContent]')) {
        $content = $event->getLink()->tgt()->getId();
        if (!json_validate($content)) {
            throw new BadRequestException("Syntax Error in json schema content: " . json_last_error_msg() . " for content starting with: " . mb_strimwidth($content, 0, 100) . ".");
        } else {
            # Successful parse.
            return;
        }
    }

    // Checks for valid XML element names/tags
    if ($relation === $ampersandApp->getRelation('elmName[Element*Name]')) {
        // See: https://www.w3schools.com/xml/xml_elements.asp
        // * Element names must start with a letter or underscore
        // * Element names cannot start with the letters xml (or XML, or Xml, etc)
        // * Element names can contain letters, digits, hyphens, underscores, and periods
        // * Element names cannot contain spaces

        $elementName = $event->getLink()->tgt()->getId();
        try {
            // Use PHPs internal implementation of rules
            new DOMElement($elementName); // @phan-suppress-current-line PhanNoopNew
        } catch (Exception $e) {
            throw new BadRequestException("Element name '{$elementName}' is not valid: element names must be valid XML tag names. Element {$event->getLink()->src()->getId()}", previous: $e);
        }
        return;
    }

    // Check for valid organization domain name (lower case + matching domain rules)
    if ($relation === $ampersandApp->getRelation('orgDomain[Organization*Domain]')) {
        $domainName = $event->getLink()->tgt()->getId();
        $regex = "/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/";
        if (!preg_match($regex, $domainName)) {
            throw new BadRequestException("Provided domain name is not valid: must be lowercase and contain only valid characters");
        }
        return;
    }
});
