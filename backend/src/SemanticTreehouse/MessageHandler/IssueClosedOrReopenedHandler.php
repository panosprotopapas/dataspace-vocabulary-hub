<?php

namespace SemanticTreehouse\MessageHandler;

use Doctrine\DBAL\Connection;
use FriendlyPixel\Ar\Ar;
use Psr\Log\LoggerInterface;
use SemanticTreehouse\Message\IssueClosedMessage;
use SemanticTreehouse\Message\IssueReopenedMessage;
use SemanticTreehouse\Utils\EmailGenerator;
use SemanticTreehouse\Utils\NotificationHelper;
use Symfony\Component\DependencyInjection\Attribute\Autoconfigure;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;
use Symfony\Component\Messenger\MessageBusInterface;

use function SemanticTreehouse\Utils\paramToBool;

#[AsMessageHandler]
#[Autoconfigure(public: true)]
class IssueClosedOrReopenedHandler
{
    public function __construct(
        private MessageBusInterface $bus,
        private Connection $connection,
        private EmailGenerator $emailGenerator,
        private NotificationHelper $notificationHelper,
        private LoggerInterface $logger,
    ) {
    }

    public function __invoke(IssueClosedMessage|IssueReopenedMessage $message): void
    {
        if (!paramToBool(getenv('STH_NOTIFICATIONS_ENABLED'))) {
            $this->logger->notice("Skipping notification handling for 'IssueClosedMessage|IssueReopenedMessage'. Notification service is not enabled");
            return;
        }

        $issue = $this->connection->executeQuery(
            "SELECT issue.*, acc.accDisplayName, per.personFirstName, per.personLastName
            FROM issue
            JOIN account acc ON acc.Account = issue.submitter
            LEFT JOIN person per ON acc.accPerson = per.Person
            WHERE Issue = :Issue",
            ['Issue' => $message->issueId]
        )->fetchAssociative();

        $project = $this->connection->executeQuery(
            "SELECT project.* FROM project WHERE Project = :Project",
            ['Project' => $issue['project']]
        )->fetchAssociative();

        $crPosts = $this->connection->executeQuery('SELECT * FROM "crpost" WHERE "crpConcerns" = :Issue', ['Issue' => $message->issueId])->fetchAllAssociative();

        /**
         * Gather all people who contributed to this issue somehow
         * @phan-suppress-next-line PhanUnextractableAnnotation
         * @var string[]
         */
        $participants = [
            // Issue creator
            $issue['submitter'],

            // People who replied to this issue
            ...Ar::map($crPosts, fn($crPost) => $crPost['crpSubmitter']),
        ];
        // TODO parse @mentions from comment body

        $shouldGetNotification = $this->notificationHelper->gatherAccountsToNotify(
            projectId: $issue['project'],
            participants: $participants,
            excludedAccountIds: [],
        );

        // Create emails
        foreach ($shouldGetNotification as $row) {
            $context = [
                'issueTitle' => $issue['title'],
                'issueUrl' => $_ENV['AMPERSAND_SERVER_URL'] . '/issue/' . $issue['Issue'],
            ];
            
            if ($message instanceof IssueClosedMessage) {
                $this->emailGenerator->sendEmail(
                    toEmail: $row['email'],
                    subject: $project
                        ? "{$project['projectName']} | {$issue['title']} (#{$issue['iid']})"
                        : "{$issue['title']} (#{$issue['iid']})",
                    template: 'email/issue_closed.html.twig',
                    context: $context,
                    reply: true,
                );
            } elseif ($message instanceof IssueReopenedMessage) {
                $this->emailGenerator->sendEmail(
                    toEmail: $row['email'],
                    subject: $project
                        ? "{$project['projectName']} | {$issue['title']} (#{$issue['iid']})"
                        : "{$issue['title']} (#{$issue['iid']})",
                    template: 'email/issue_reopened.html.twig',
                    context: $context,
                    reply: true,
                );
            }
        }
    }
}
