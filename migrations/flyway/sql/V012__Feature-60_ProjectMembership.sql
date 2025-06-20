CREATE TABLE "ProjectMembership"
     ( "ProjectMembership" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "account" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "expirationDate" DATE DEFAULT NULL /* DATE */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "role" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tsAdded" DATETIME DEFAULT NULL /* DATETIME */
     , PRIMARY KEY ("ProjectMembership")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ProjectMembership_0" ON "ProjectMembership" ("account");
CREATE INDEX "ProjectMembership_1" ON "ProjectMembership" ("expirationDate");
CREATE INDEX "ProjectMembership_2" ON "ProjectMembership" ("project");
CREATE INDEX "ProjectMembership_3" ON "ProjectMembership" ("role");
CREATE INDEX "ProjectMembership_4" ON "ProjectMembership" ("tsAdded");

ALTER TABLE Project ADD projectGroup VARCHAR(255) DEFAULT NULL AFTER projectAccount;
CREATE INDEX "Project_projectGroup" ON "Project" ("projectGroup");

CREATE TABLE "Community"
     ( "Community" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Community")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Community_0" ON "Community" ("name");