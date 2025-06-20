<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use SemanticTreehouse\Controller\CodelistController;
use SemanticTreehouse\Controller\JsonSchemaController;
use SemanticTreehouse\Controller\OntologyController;
use SemanticTreehouse\Controller\SpecificationController;
use SemanticTreehouse\Controller\TaxonomyController;

/** @var \Slim\App $api */
global $api;

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/specification/-/{specId}', function () {
    $this->get('/icon', SpecificationController::class . ':getIcon');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/specification/codelist/{codeListId}', function () {
    $this->get('/export/spreadsheet', CodelistController::class . ':exportToExcel');
    $this->get('/export/skos', CodelistController::class . ':exportToSkos');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/specification/ontology/{ontologyId}', function () {
    $this->get('/version/{versionId}/webvowl', OntologyController::class . ':redirectToWebVOWL');
    $this->get('/version/{versionId}', OntologyController::class . ':exportOntologyVersion');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/ontology_version/{ontologyVersionId}', function () {
    $this->get('/class_dto/{classUri}', OntologyController::class . ':getOntologyClassDTO');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/taxonomy/{taxonomyId}', function () {
    $this->get('/version/{taxonomyVersionId}/export/skos', TaxonomyController::class . ':exportAsSKOS');
    $this->get('/version/{taxonomyVersionId}/export/tree', TaxonomyController::class . ':exportToSpreadsheet');
    $this->get('/version/{taxonomyVersionId}/export/csv', TaxonomyController::class . ':exportToCsv');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/specification/json-schema-specification/-', function () {
    $this->get('/version/{jsonSchemaSpecificationVersionId}', JsonSchemaController::class . ':exportJsonSchema');
});
