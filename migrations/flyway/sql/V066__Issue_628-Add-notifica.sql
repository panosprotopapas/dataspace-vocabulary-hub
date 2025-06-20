ALTER TABLE "Account" ADD COLUMN "defaultNotifConfig" VARCHAR(255) DEFAULT NULL AFTER "accountProcessedByExecEngine";
CREATE INDEX "Account_defaultNotifConfig" ON "Account" ("defaultNotifConfig");

/* ------------- */
/* Plug DigestType */
/*               */
/* attributes:   */
/* I[DigestType] */
/* ------------- */
CREATE TABLE "DigestType"
     ( "DigestType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("DigestType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
INSERT IGNORE INTO "DigestType" ("DigestType") VALUES ('never'), ('instant'), ('daily'), ('weekly');

/* ------------ */
/* Plug EventType */
/*              */
/* attributes:  */
/* I[EventType] */
/* ------------ */
CREATE TABLE "EventType"
     ( "EventType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
INSERT IGNORE INTO "EventType" ("EventType") VALUES ('issue-new');

/* --------------------------------------------------------------------------------------------------------------------------------- */
/* Plug notifConfigEventTypes                                                                                                        */
/*                                                                                                                                   */
/* attributes:                                                                                                                       */
/* I[NotificationConfig]/\notifConfigEventTypes [NotificationConfig*EventType];notifConfigEventTypes [NotificationConfig*EventType]~ */
/* notifConfigEventTypes [NotificationConfig*EventType]                                                                              */
/* --------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "notifConfigEventTypes"
     ( "NotificationConfig" VARCHAR(255) NOT NULL /* OBJECT */
     , "EventType" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationConfig", "EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "notifConfigEventTypes_0" ON "notifConfigEventTypes" ("NotificationConfig");
CREATE INDEX "notifConfigEventTypes_1" ON "notifConfigEventTypes" ("EventType");
/* --------------------------------------------------------- */
/* Plug NotificationChannel                                  */
/*                                                           */
/* attributes:                                               */
/* I[NotificationChannel]                                    */
/* channelForAccount [NotificationChannel*Account]           */
/* channelType [NotificationChannel*NotificationChannelType] */
/* email [NotificationChannel*Emailaddress]                  */
/* --------------------------------------------------------- */
CREATE TABLE "NotificationChannel"
     ( "NotificationChannel" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "channelForAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "channelType" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "email" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("NotificationChannel")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "NotificationChannel_0" ON "NotificationChannel" ("channelForAccount");
CREATE INDEX "NotificationChannel_1" ON "NotificationChannel" ("channelType");
CREATE INDEX "NotificationChannel_2" ON "NotificationChannel" ("email");
/* -------------------------- */
/* Plug NotificationChannelType */
/*                            */
/* attributes:                */
/* I[NotificationChannelType] */
/* -------------------------- */
CREATE TABLE "NotificationChannelType"
     ( "NotificationChannelType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationChannelType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
INSERT IGNORE INTO "NotificationChannelType" ("NotificationChannelType") VALUES ('email');

/* -------------------------------------------------- */
/* Plug NotificationConfig                            */
/*                                                    */
/* attributes:                                        */
/* I[NotificationConfig]                              */
/* channel [NotificationConfig*NotificationChannel]   */
/* digest [NotificationConfig*DigestType]             */
/* forAccount [NotificationConfig*Account]            */
/* forProject [NotificationConfig*Project]            */
/* level [NotificationConfig*NotificationLevelPreset] */
/* -------------------------------------------------- */
CREATE TABLE "NotificationConfig"
     ( "NotificationConfig" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "channel" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "digest" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "forAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "forProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "level" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationConfig")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "NotificationConfig_0" ON "NotificationConfig" ("channel");
CREATE INDEX "NotificationConfig_1" ON "NotificationConfig" ("digest");
CREATE INDEX "NotificationConfig_2" ON "NotificationConfig" ("forAccount");
CREATE INDEX "NotificationConfig_3" ON "NotificationConfig" ("forProject");
CREATE INDEX "NotificationConfig_4" ON "NotificationConfig" ("level");
/* -------------------------- */
/* Plug NotificationLevelPreset */
/*                            */
/* attributes:                */
/* I[NotificationLevelPreset] */
/* -------------------------- */
CREATE TABLE "NotificationLevelPreset"
     ( "NotificationLevelPreset" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationLevelPreset")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;

INSERT IGNORE INTO "NotificationLevelPreset" ("NotificationLevelPreset") 
VALUES ('all'), ('participate'), ('mention'), ('none');

/* ---------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug notifLevelEventTypes                                                                                                                      */
/*                                                                                                                                                */
/* attributes:                                                                                                                                    */
/* I[NotificationLevelPreset]/\notifLevelEventTypes [NotificationLevelPreset*EventType];notifLevelEventTypes [NotificationLevelPreset*EventType]~ */
/* notifLevelEventTypes [NotificationLevelPreset*EventType]                                                                                       */
/* ---------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "notifLevelEventTypes"
     ( "NotificationLevelPreset" VARCHAR(255) NOT NULL /* OBJECT */
     , "EventType" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationLevelPreset", "EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "notifLevelEventTypes_0" ON "notifLevelEventTypes" ("NotificationLevelPreset");
CREATE INDEX "notifLevelEventTypes_1" ON "notifLevelEventTypes" ("EventType");

INSERT IGNORE INTO "notifLevelEventTypes" ("NotificationLevelPreset", "EventType") 
VALUES ('all', 'issue-new'), ('participate', 'issue-new');
