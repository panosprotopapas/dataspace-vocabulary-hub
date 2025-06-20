<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use SemanticTreehouse\Controller\TreeViewController;
use SemanticTreehouse\Controller\WizardDesignController;
use SemanticTreehouse\Controller\WizardExportController;
use SemanticTreehouse\Exception\AccessDeniedException;
use Slim\Http\Request;
use Slim\Http\Response;

/** @var \Slim\App $api */
global $api;

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/fit/wizard/element/{elementId}', function () {
    $this->get('', WizardDesignController::class . ':getWizardDataForElement');
    $this->get('/thing', WizardDesignController::class . ':getWizardDataForThing');
    $this->get('/class/{uri}', WizardDesignController::class . ':getWizardDataForClass');
    $this->post('/subelements', WizardDesignController::class . ':addSubElementsForElement');
    $this->post('/subelements/from_sample', WizardDesignController::class . ':addSubElementsFromSampleData');
    $this->get('/subelements/descendants/add', WizardDesignController::class . ':addAllSubElementsForDescendantsOfElement');
    $this->post(':copy-from/{predecessorElementId}', TreeViewController::class . ':copyFromPredecessor');
})
/**
* @phan-closure-scope \Slim\Container
*/
->add(function (Request $request, Response $response, callable $next) {
    /** @var \Ampersand\AmpersandApp $ampersandApp */
    $ampersandApp = $this['ampersand_app'];
 
    // Access control check
    if ($ampersandApp->hasRole(['Beheerder'])) { // TODO: add configuration to check access rights
        return $next($request, $response);
    } else {
        throw new AccessDeniedException("You do not have access to the FIT Wizard functionality");
    }
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/fit/message/{messageId}', function () {
    $this->get('/tree', TreeViewController::class . ':exportToSpreadsheet'); //TODO: not really FIT component. Move to other API group
    $this->get('/xml/schema', WizardExportController::class . ':getXmlSchema');
    $this->get('/xml/example', WizardExportController::class . ':getXmlExample');
    $this->get('/rml', WizardExportController::class . ':getRml');
    $this->get('/json/schema', WizardExportController::class . ':getJsonSchema');
    $this->get('/json/example', WizardExportController::class . ':getJsonExample');
    $this->get('/rdf/shacl', WizardExportController::class . ':getShacl');
    $this->get('/rdf/example', WizardExportController::class . ':getRdfExample');
    $this->get('/openapi', WizardExportController::class . ':getOpenApiSpecification');
    $this->get('/graph-pattern', WizardExportController::class . ':getGraphPattern');
})
/**
* @phan-closure-scope \Slim\Container
*/
->add(function (Request $request, Response $response, callable $next) {
    /** @var \Ampersand\AmpersandApp $ampersandApp */
    $ampersandApp = $this['ampersand_app'];
 
    // Access control check
    if ($ampersandApp->hasRole(['User'])) { // TODO: add configuration to check access rights
        return $next($request, $response);
    } else {
        throw new AccessDeniedException("You do not have access to the FIT Wizard functionality");
    }
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/fit/wizard/ontology', function () {
    $this->get('/{ontologyVersionId}/classes', WizardDesignController::class . ':getClassesFromOntology');
})
/**
* @phan-closure-scope \Slim\Container
*/
->add(function (Request $request, Response $response, callable $next) {
    /** @var \Ampersand\AmpersandApp $ampersandApp */
    $ampersandApp = $this['ampersand_app'];
 
    // Access control check
    if ($ampersandApp->hasRole(['Beheerder'])) { // TODO: add configuration to check access rights
        return $next($request, $response);
    } else {
        throw new AccessDeniedException("You do not have access to the FIT Wizard functionality");
    }
});
