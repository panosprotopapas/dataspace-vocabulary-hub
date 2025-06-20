<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use SemanticTreehouse\Controller\FileObjectController;
use SemanticTreehouse\Controller\UploadImageController;
use SemanticTreehouse\Exception\AccessDeniedException;
use Slim\Http\Request;
use Slim\Http\Response;

/** @var \Slim\App $api */
global $api;

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/uploads', function () {
    $this->get('/{objectId}/{fileName}', FileObjectController::class . ':getObject');
    $this->post('/{objectId}', FileObjectController::class . ':upload');
});

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/upload_image', function () {
    $this->post('/upload', UploadImageController::class . ':uploadImage');
    $this->get('/get/{uuid}/{filename}', UploadImageController::class . ':getImageUpload');
})
/**
 * @phan-closure-scope \Slim\Container
 */
->add(function (Request $request, Response $response, callable $next) {
    /** @var \Ampersand\AmpersandApp $ampersandApp */
    $ampersandApp = $this['ampersand_app'];
 
    // Access control check
    if ($ampersandApp->hasRole(['User'])) {
        return $next($request, $response);
    } else {
        throw new AccessDeniedException("Not allowed");
    }
});
