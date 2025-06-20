/* ----------------------------------------------------------------------------------------------------------------- */
/* Plug orgExternalIdentifier                                                                                        */
/*                                                                                                                   */
/* attributes:                                                                                                       */
/* I[Organization]/\orgExternalIdentifier [Organization*Identifier];orgExternalIdentifier [Organization*Identifier]~ */
/* orgExternalIdentifier [Organization*Identifier]                                                                   */
/* ----------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "orgExternalIdentifier"
     ( "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , "Identifier" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Organization", "Identifier")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "orgExternalIdentifier_Organization" ON "orgExternalIdentifier" ("Organization");
CREATE INDEX "orgExternalIdentifier_Identifier" ON "orgExternalIdentifier" ("Identifier");