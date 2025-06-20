<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use Slim\Http\Request;
use Slim\Http\Response;
use SemanticTreehouse\Controller\ValidatorController;
use SemanticTreehouse\Exception\AccessDeniedException;

/** @var \Slim\App $api */
global $api;

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/evalidator', function () {
    $this->get('/info', ValidatorController::class . ':getValidatorInfo');
    $this->get('/schematron-object/{objectId}/content', ValidatorController::class . ':getSchematronObject');
    $this->get('/syntax/{syntaxBindingId}/schematron/rules', ValidatorController::class . ':getSchematronRulesForSyntax');
    $this->get('/syntax/{syntaxBindingId}/schematron/codelists', ValidatorController::class . ':getCodelistRulesForSyntax');
    $this->get('/syntax/{syntaxBindingId}/example/{exampleId}', ValidatorController::class . ':getExampleMessageForSyntax');
    $this->post('/syntax/{syntaxBindingId}/validate', ValidatorController::class . ':validateBodyForSyntax');
})
/**
 * @phan-closure-scope \Slim\Container
 */
->add(function (Request $request, Response $response, callable $next) {
    /** @var \Ampersand\AmpersandApp $ampersandApp */
    $ampersandApp = $this['ampersand_app'];

    // Access-Token provided in header
    if ($request->hasHeader('Access-Token')) {
        $allowedTokens = $ampersandApp->getSettings()->get('evalidator.accessTokens', []);
        if (in_array($request->getHeader('Access-Token')[0], $allowedTokens, true)) {
            return $next($request, $response);
        } else {
            throw new AccessDeniedException("You do not have acces to the eValidator functionality: Invalid access token.");
        }
    // Regular RBAC check
    } elseif ($ampersandApp->isAccessibleIfc($ampersandApp->getModel()->getInterface('EValidatorMessages'))) {
        return $next($request, $response);
    } else {
        throw new AccessDeniedException("You do not have access to the eValidator functionality");
    }
});
