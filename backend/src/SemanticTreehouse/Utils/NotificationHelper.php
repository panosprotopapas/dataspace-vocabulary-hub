<?php

namespace SemanticTreehouse\Utils;

use Doctrine\DBAL\Connection;
use FriendlyPixel\Ar\Ar;

/**
 * Helper for notifications, gather people who should be notified etc.
 */
class NotificationHelper
{
    public function __construct(
        private Connection $connection,
    ) {
    }
    
    /**
     * Gather all accounts that should get notified for activity on $projectId.
     * This checks the notificationconfig for every account.
     *
     * @param string[] $participants Account ids that participated. For example, users who commented on Issue.
     * @param string[] $excludedAccountIds Account ids that should not be notified, for example because they created the Reply we're processing.
     * @return (array{accountId: string, email: string})[]
     */
    public function gatherAccountsToNotify(string|null $projectId, array $participants, array $excludedAccountIds): array
    {
        $participants = Ar::wrap($participants)
            ->unique()
            ->filter(fn($p) => $p !== null)
            ->unwrap();
        
        /** @var (array{accountId: string, email: string})[] */
        $shouldGetNotification = [];
        
        // For each partipant, check config too see if they should receive notification about this
        foreach ($participants as $participant) {
            $config = $this->getNotificationConfig($participant, $projectId);
            
            if (in_array($config['level'], ['all', 'participate'])) {
                $shouldGetNotification[] = ['accountId' => $participant, 'email' => $config['email']];
            }
        }
        
        // Get accounts that want notification because of global or project "all" config level
        $others = $this->connection->executeQuery(
            "SELECT 
                acc.Account,
                (
                    select nc.email
                    from notificationconfig conf
                    join notificationchannel nc on nc.NotificationChannel = conf.channel
                    where acc.defaultNotifConfig = conf.NotificationConfig -- default for user
                    and conf.level = 'all'
                    and nc.channelType = 'email'
                ) as defaultConfigEmail,
                (
                    select nc.email
                    from notificationconfig conf
                    join notificationchannel nc on nc.NotificationChannel = conf.channel
                    where acc.defaultNotifConfig != conf.NotificationConfig  -- not default
                    and conf.forAccount = acc.Account
                    and conf.forProject = :projectId
                    and conf.forProject IS NOT NULL
                    and conf.level = 'all'
                    and nc.channelType = 'email'
                ) as projectConfigEmail
            FROM account acc
            HAVING defaultConfigEmail IS NOT NULL OR projectConfigEmail IS NOT NULL
            ",
            [
                'projectId' => $projectId,
            ]
        )->fetchAllAssociative();
        foreach ($others as $other) {
            $shouldGetNotification[] = [
                'accountId' => $other['Account'],
                'email' => $other['defaultConfigEmail'] ?? $other['projectConfigEmail']
            ];
        }
        
        $shouldGetNotification = Ar::wrap($shouldGetNotification)
            // Remove excluded accounts
            ->filter(fn($item) => !in_array($item['accountId'], $excludedAccountIds))
            // Remove duplicates
            ->unique()
            ->unwrap();
        
        return $shouldGetNotification;
    }
    
    /**
     * Get relevant notificationconfig for account, project level if present else default
     */
    public function getNotificationConfig(string $accountId, string|null $projectId): array
    {
        $account = $this->connection->executeQuery(
            'SELECT * FROM account WHERE "Account" = :account',
            ['account' => $accountId]
        )->fetchAssociative();
        
        $defaultConfig = $this->connection->executeQuery(
            "SELECT * FROM notificationconfig conf
            JOIN notificationchannel nc ON nc.NotificationChannel = conf.channel
            WHERE nc.channelType = 'email'
            AND conf.NotificationConfig = :defaultConfigId",
            ['defaultConfigId' => $account['defaultNotifConfig']]
        )->fetchAssociative();
        
        $projectLevelConfig = null;
        if ($projectId) {
            $projectLevelConfig = $this->connection->executeQuery(
                "SELECT * FROM notificationconfig conf
                JOIN notificationchannel nc ON nc.NotificationChannel = conf.channel
                WHERE nc.channelType = 'email'
                AND conf.forAccount = :accountId
                AND conf.forProject = :projectId
                ",
                [
                    'accountId' => $accountId,
                    'projectId' => $projectId,
                ]
            )->fetchAssociative();
        }
        
        return $projectLevelConfig ?: $defaultConfig;
    }
}
