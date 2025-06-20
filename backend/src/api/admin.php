<?php

/** @phan-file-suppress PhanInvalidFQSENInCallable */

use SemanticTreehouse\Controller\AdminController;

/** @var \Slim\App $api */
global $api;

/**
 * @phan-closure-scope \Slim\App
 */
$api->group('/sth-admin', function () {
    $this->post('/setup:initialize', AdminController::class . ':initialSetup');
    $this->post('/setup/admin-account', AdminController::class . ':addAdminAccount');
    $this->post('/import', AdminController::class . ':import');
    
    $this->get('/messenger:dispatch-test-message', AdminController::class . ':dispatchTestMessage');
    $this->get('/messenger:dispatch-test-email', AdminController::class . ':dispatchTestEmail');
});
