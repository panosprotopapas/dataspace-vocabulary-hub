<?php

/**
 * Listen to ampersand events, and dispatch the messages that will turn this into notifications for
 * the users that want them.
 */

use Ampersand\Event\AtomEvent;
use Ampersand\Event\ResourceEvent;
use Ampersand\Event\TransactionEvent;
use FriendlyPixel\Ar\Ar;
use SemanticTreehouse\Message\IssueClosedMessage;
use SemanticTreehouse\Message\IssueReopenedMessage;
use SemanticTreehouse\Message\NewIssueMessage;
use SemanticTreehouse\Message\NewCRPostMessage;

/** @var \Ampersand\AmpersandApp $ampersandApp */
global $ampersandApp;
/** @var \Slim\Container */
global $apiContainer;
// @phan-suppress-next-line PhanUnextractableAnnotation
/** @var string[] */
$newIssueIds = [];
// @phan-suppress-next-line PhanUnextractableAnnotation
/** @var string[] */
$newCRPostIds = [];
// @phan-suppress-next-line PhanUnextractableAnnotation
/** @var string[] */
$issueClosedIds = [];
// @phan-suppress-next-line PhanUnextractableAnnotation
/** @var string[] */
$issueReopenedIds = [];

$ampersandApp->eventDispatcher()->addListener(AtomEvent::ADDED, function (AtomEvent $event) use (
    &$newIssueIds,
    &$newCRPostIds
): void {
    $conceptName = $event->getAtom()->concept->name;

    /* Listen for new Issues created */
    if ($conceptName === 'Issue') {
        $newIssueIds[] = $event->getAtom()->getId();
    }

    /* Listen for new CRPost (issue reply) created */
    if ($conceptName === 'CRPost') {
        $newCRPostIds[] = $event->getAtom()->getId();
    }
});

$ampersandApp->eventDispatcher()->addListener(ResourceEvent::PATCHED, function (ResourceEvent $event) use (
    &$issueClosedIds,
    &$issueReopenedIds,
): void {
    $conceptName = $event->resource->concept->name;

    if ($conceptName === 'Issue') {
        /* Listen for issue closed */
        if (
            Ar::search($event->body, fn ($p) =>
            $p->op === 'replace' && $p->path === 'Issue/Is_32_open' && $p->value === false)
        ) {
            $issueClosedIds[] = $event->resource->getId();
        }

        /* Listen for issue reopened */
        if (
            Ar::search($event->body, fn ($p) =>
            $p->op === 'replace' && $p->path === 'Issue/Is_32_open' && $p->value === true)
        ) {
            $issueReopenedIds[] = $event->resource->getId();
        }
    }
});

// Wait for commit before dispatching messages, so we don't send notifications when there is a rollback
$ampersandApp->eventDispatcher()->addListener(TransactionEvent::COMMITTED, function (TransactionEvent $event) use (
    &$newIssueIds,
    &$newCRPostIds,
    &$issueClosedIds,
    &$issueReopenedIds,
    $apiContainer
): void {
    /** @var \Symfony\Component\Messenger\MessageBusInterface */
    $messageBus = $apiContainer->get('messageBus');

    foreach ($newIssueIds as $issueId) {
        $messageBus->dispatch(new NewIssueMessage($issueId));
    }
    $newIssueIds = [];

    foreach ($newCRPostIds as $crPostId) {
        $messageBus->dispatch(new NewCRPostMessage($crPostId));
    }
    $newCRPostIds = [];

    foreach ($issueClosedIds as $issueId) {
        $messageBus->dispatch(new IssueClosedMessage($issueId));
    }
    $issueClosedIds = [];

    foreach ($issueReopenedIds as $issueId) {
        $messageBus->dispatch(new IssueReopenedMessage($issueId));
    }
    $issueReopenedIds = [];
});
