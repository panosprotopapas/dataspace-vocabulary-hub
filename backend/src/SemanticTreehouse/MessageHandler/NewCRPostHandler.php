<?php

namespace SemanticTreehouse\MessageHandler;

use Doctrine\DBAL\Connection;
use FriendlyPixel\Ar\Ar;
use Psr\Log\LoggerInterface;
use SemanticTreehouse\Message\NewCRPostMessage;
use SemanticTreehouse\Utils\EmailGenerator;
use SemanticTreehouse\Utils\NotificationHelper;
use Symfony\Component\DependencyInjection\Attribute\Autoconfigure;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;
use Symfony\Component\Messenger\MessageBusInterface;

use function SemanticTreehouse\Utils\paramToBool;

#[AsMessageHandler]
#[Autoconfigure(public: true)]
class NewCRPostHandler
{
    public function __construct(
        private MessageBusInterface $bus,
        private Connection $connection,
        private EmailGenerator $emailGenerator,
        private NotificationHelper $notificationHelper,
        private LoggerInterface $logger,
    ) {
    }

    public function __invoke(NewCRPostMessage $newCRPost): void
    {
        if (!paramToBool(getenv('STH_NOTIFICATIONS_ENABLED'))) {
            $this->logger->notice("Skipping notification handling for 'NewCRPostMessage'. Notification service is not enabled");
            return;
        }

        $crPost = $this->connection->executeQuery(
            "SELECT crpost.*, acc.accDisplayName, per.personFirstName, per.personLastName
            FROM crpost
            JOIN account acc ON crpost.crpSubmitter = acc.Account
            LEFT JOIN person per ON acc.accPerson = per.Person
            WHERE CRPost = :CRPost",
            ['CRPost' => $newCRPost->crPostId]
        )->fetchAssociative();

        $issue = $this->connection->executeQuery(
            "SELECT issue.* FROM issue WHERE Issue = :Issue",
            ['Issue' => $crPost['crpConcerns']]
        )->fetchAssociative();

        $project = $this->connection->executeQuery(
            "SELECT project.* FROM project WHERE Project = :Project",
            ['Project' => $issue['project']]
        )->fetchAssociative();

        $crPosts = $this->connection->executeQuery('SELECT * FROM "crpost" WHERE "crpConcerns" = :Issue', ['Issue' => $crPost['crpConcerns']])->fetchAllAssociative();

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
            excludedAccountIds: [$crPost['crpSubmitter']],
        );

        // Create emails
        foreach ($shouldGetNotification as $row) {
            $this->emailGenerator->sendEmail(
                toEmail: $row['email'],
                subject: $project
                    ? "{$project['projectName']} | {$issue['title']} (#{$issue['iid']})"
                    : "{$issue['title']} (#{$issue['iid']})",
                template: 'email/new_crpost.html.twig',
                context: [
                    'submitter' => $crPost['personFirstName'] ? $crPost['personFirstName'] . ' ' . $crPost['personLastName'] : $crPost['accDisplayName'],
                    'crpText' => $this->emailGenerator->sanitizeMarkdownForEmail($crPost['crpPost']),
                    'issueUrl' => $_ENV['AMPERSAND_SERVER_URL'] . '/issue/' . $issue['Issue'],
                ],
                reply: true,
            );
        }
    }
}
