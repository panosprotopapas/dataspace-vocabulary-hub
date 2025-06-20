<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use PHP_DCAT_AP\Exception\MissingMandatoryPropertyException;
use SemanticTreehouse\Controller\DcatController;
use SemanticTreehouse\Exception\BadRequestException;
use Slim\Http\Request;
use Slim\Http\Response;

/** @var \Slim\App $api */
global $api;

$checkOutputType = function (Request $request, Response $response, callable $next) {
    $type = $request->getQueryParam('type', 'dcat'); // default to 'dcat'
    
    // Currently only DCAT is supported as output type
    if (!in_array($type, ['dcat'])) {
        throw new BadRequestException("Unsupported type. Supported type(s) are 'dcat'");
    }

    return $next($request, $response);
};

$catchExceptions = function (Request $request, Response $response, callable $next) {
    try {
        return $next($request, $response);
    } catch (MissingMandatoryPropertyException $e) {
        throw new BadRequestException($e->getMessage() . ". You can use param 'checkRequired=false' to temporary disable the check.");
    }
};

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/environment/-/', function () {
    // Environment gives the dcat export of the projects you have access to.
    $this->get('', DcatController::class . ':exportEnvironment');
})
->add($checkOutputType)
->add($catchExceptions);

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/projects', function () {
    // Exports only the project with projectId equal to param or nothing if not found.
    $this->get('/{projectId}', DcatController::class . ':exportProject');
    // All projects under /-/ and under bare /projects and /projects/.
    $this->get('', DcatController::class . ':exportProject');
    $this->get('/', DcatController::class . ':exportProject');
    $this->get('/-/', DcatController::class . ':exportProject');
})
->add($checkOutputType)
->add($catchExceptions);
