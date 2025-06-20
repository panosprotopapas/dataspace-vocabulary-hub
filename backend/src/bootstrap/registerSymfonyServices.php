<?php

/**
 * Take the symfony services we want to use, and register them in SlimPHP container, so that
 * we can easily use them from Slim endpoints.
 */

// phpcs:disable PSR1.Files.SideEffects.FoundWithSymbols

use SemanticTreehouse\MessageHandler\NewIssueHandler;
use SemanticTreehouse\Symfony\Kernel;
use SemanticTreehouse\Utils\EmailGenerator;
use Slim\Container;

// @phan-suppress-next-line PhanUnextractableAnnotation
/** @var Container */
global $apiContainer;

$kernel = null;
function getSymfonyKernel(): Kernel
{
    global $kernel;
    
    if ($kernel === null) {
        global $apiContainer;
        $slimPhpDev = $apiContainer->get('settings')['displayErrorDetails'];
        $kernel = new Kernel($slimPhpDev ? 'dev' : 'prod', $slimPhpDev);
        $kernel->boot();
    }
    
    return $kernel;
}

$apiContainer['messageBus'] = function ($container) {
    $kernel = getSymfonyKernel();
    return $kernel->getContainer()->get('messenger.default_bus');
};

$apiContainer['emailGenerator'] = function ($container) {
    $kernel = getSymfonyKernel();
    return $kernel->getContainer()->get(EmailGenerator::class);
};

$apiContainer['newIssueHandler'] = function ($container) {
    $kernel = getSymfonyKernel();
    return $kernel->getContainer()->get(NewIssueHandler::class);
};
