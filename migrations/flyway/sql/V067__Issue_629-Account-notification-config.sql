-- Add channel for every account
INSERT INTO "NotificationChannel"
("NotificationChannel", "channelForAccount", "channelType", "email")
SELECT
    CONCAT('NotificationChannel_', UUID()),
    "Account",
    'email',
    "accUserid"
FROM "Account";

-- Add default notification config for every account
INSERT INTO "NotificationConfig"
("NotificationConfig", "channel", "digest", "forAccount", "forProject", "level")
SELECT
    CONCAT('NotificationConfig_', UUID()),
    c.NotificationChannel,
    'instant',
    a.Account,
    NULL,
    'participate'
FROM "Account" AS a
JOIN "NotificationChannel" AS c ON a.Account = c.channelForAccount;


SET SQL_SAFE_UPDATES=0;
UPDATE "Account" AS a
JOIN "NotificationConfig" AS c ON a.Account = c.forAccount
SET a.defaultNotifConfig = c.NotificationConfig;
