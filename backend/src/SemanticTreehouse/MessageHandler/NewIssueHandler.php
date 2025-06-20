<?php

namespace SemanticTreehouse\MessageHandler;

use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;
use SemanticTreehouse\Message\NewIssueMessage;
use SemanticTreehouse\Utils\EmailGenerator;
use SemanticTreehouse\Utils\NotificationHelper;
use Symfony\Component\DependencyInjection\Attribute\Autoconfigure;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;
use Symfony\Component\Messenger\MessageBusInterface;

use function SemanticTreehouse\Utils\paramToBool;

#[AsMessageHandler]
#[Autoconfigure(public: true)]
class NewIssueHandler
{
    public function __construct(
        private MessageBusInterface $bus,
        private Connection $connection,
        private EmailGenerator $emailGenerator,
        private NotificationHelper $notificationHelper,
        private LoggerInterface $logger,
    ) {
    }

    public function __invoke(NewIssueMessage $newIssue): void
    {
        if (!paramToBool(getenv('STH_NOTIFICATIONS_ENABLED'))) {
            $this->logger->notice("Skipping notification handling for 'NewIssueMessage'. Notification service is not enabled");
            return;
        }

        $issue = $this->connection->executeQuery(
            "SELECT issue.*, acc.accDisplayName, per.personFirstName, per.personLastName
            FROM issue
            JOIN account acc ON acc.Account = issue.submitter
            LEFT JOIN person per ON acc.accPerson = per.Person
            WHERE Issue = :Issue",
            ['Issue' => $newIssue->issueId]
        )->fetchAssociative();

        $project = $this->connection->executeQuery(
            "SELECT project.* FROM project WHERE Project = :Project",
            ['Project' => $issue['project']]
        )->fetchAssociative();

        // Gather all people who contributed to this issue somehow
        $participants = [];
        // TODO parse @mentions from comment body

        $shouldGetNotification = $this->notificationHelper->gatherAccountsToNotify(
            projectId: $issue['project'],
            participants: $participants,
            excludedAccountIds: [$issue['submitter']],
        );

        // Create emails
        foreach ($shouldGetNotification as $row) {
            $this->emailGenerator->sendEmail(
                toEmail: $row['email'],
                subject: $project
                        ? "{$project['projectName']} | {$issue['title']} (#{$issue['iid']})"
                        : "{$issue['title']} (#{$issue['iid']})",
                template: 'email/new_issue.html.twig',
                context: [
                    'submitter' => $issue['personFirstName'] ? $issue['personFirstName'] . ' ' . $issue['personLastName'] : $issue['accDisplayName'],
                    'issueTitle' => $issue['title'],
                    'issueRequest' => $this->emailGenerator->sanitizeMarkdownForEmail($issue['request']),
                    'issueDateCreated' => $issue['dateCreated'],
                    'issueUrl' => $_ENV['AMPERSAND_SERVER_URL'] . '/issue/' . $newIssue->issueId,
                ],
                reply: false,
            );
        }
    }
}
