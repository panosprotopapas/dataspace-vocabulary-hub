CREATE TABLE IF NOT EXISTS "Language"
     ( "Language" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("Language")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;

INSERT INTO "Language" ("Language") VALUES ('en'), ('nl');

ALTER TABLE "SpecVersion" ADD COLUMN "prefLanguage" VARCHAR(255) DEFAULT NULL AFTER "localContent";
CREATE INDEX "SpecVersion_prefLanguage" ON "SpecVersion" ("prefLanguage");

SET SQL_SAFE_UPDATES=0;
UPDATE "SpecVersion" SET "prefLanguage" = 'en';
