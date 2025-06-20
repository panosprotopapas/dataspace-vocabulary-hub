CREATE TABLE "specCreatedByOrg"
     ( "Specification" VARCHAR(255) NOT NULL /* OBJECT */
     , "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Specification", "Organization")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specCreatedByOrg_0" ON "specCreatedByOrg" ("Specification");
CREATE INDEX "specCreatedByOrg_1" ON "specCreatedByOrg" ("Organization");