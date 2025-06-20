/* ------------------------------------------------------------------------------------------------------ */
/* Plug accountSubscription                                                                               */
/*                                                                                                        */
/* attributes:                                                                                            */
/* I[Account]/\accountSubscription [Account*SubscriptionId];accountSubscription [Account*SubscriptionId]~ */
/* accountSubscription [Account*SubscriptionId]                                                           */
/* ------------------------------------------------------------------------------------------------------ */
CREATE TABLE "accountSubscription"
     ( "Account" VARCHAR(255) NOT NULL /* OBJECT */
     , "SubscriptionId" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Account", "SubscriptionId")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "accountSubscription_0" ON "accountSubscription" ("Account");
CREATE INDEX "accountSubscription_1" ON "accountSubscription" ("SubscriptionId");
/* ------------------------------------- */
/* Plug Subscription                     */
/*                                       */
/* attributes:                           */
/* I[Subscription]                       */
/* account [Subscription*Account]        */
/* endDateTime [Subscription*DateTime]   */
/* startDateTime [Subscription*DateTime] */
/* type [Subscription*SubscriptionType]  */
/* ------------------------------------- */
CREATE TABLE "Subscription"
     ( "Subscription" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "account" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "endDateTime" DATETIME DEFAULT NULL /* DATETIME */
     , "startDateTime" DATETIME DEFAULT NULL /* DATETIME */
     , "type" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("Subscription")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Subscription_0" ON "Subscription" ("account");
CREATE INDEX "Subscription_1" ON "Subscription" ("endDateTime");
CREATE INDEX "Subscription_2" ON "Subscription" ("startDateTime");
CREATE INDEX "Subscription_3" ON "Subscription" ("type");
/* ----------------- */
/* Plug SubscriptionId */
/*                   */
/* attributes:       */
/* I[SubscriptionId] */
/* ----------------- */
CREATE TABLE "SubscriptionId"
     ( "SubscriptionId" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SubscriptionId_0" ON "SubscriptionId" ("SubscriptionId");
/* -------------------------------------------- */
/* Plug SubscriptionType                        */
/*                                              */
/* attributes:                                  */
/* I[SubscriptionType]                          */
/* community [SubscriptionType*Community]       */
/* id [SubscriptionType*SubscriptionId]         */
/* label [SubscriptionType*Label]               */
/* subscriptionTypeRole [SubscriptionType*Role] */
/* -------------------------------------------- */
CREATE TABLE "SubscriptionType"
     ( "SubscriptionType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "community" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "id" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "subscriptionTypeRole" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("SubscriptionType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SubscriptionType_0" ON "SubscriptionType" ("community");
CREATE INDEX "SubscriptionType_1" ON "SubscriptionType" ("id");
CREATE INDEX "SubscriptionType_2" ON "SubscriptionType" ("label");
CREATE INDEX "SubscriptionType_3" ON "SubscriptionType" ("subscriptionTypeRole");
/* ------------------------------------------------------------------------------------------------------------------- */
/* Plug subscriptionTypeGroup                                                                                          */
/*                                                                                                                     */
/* attributes:                                                                                                         */
/* I[SubscriptionType]/\subscriptionTypeGroup [SubscriptionType*Group];subscriptionTypeGroup [SubscriptionType*Group]~ */
/* subscriptionTypeGroup [SubscriptionType*Group]                                                                      */
/* ------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "subscriptionTypeGroup"
     ( "SubscriptionType" VARCHAR(255) NOT NULL /* OBJECT */
     , "Group" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SubscriptionType", "Group")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "subscriptionTypeGroup_0" ON "subscriptionTypeGroup" ("SubscriptionType");
CREATE INDEX "subscriptionTypeGroup_1" ON "subscriptionTypeGroup" ("Group");