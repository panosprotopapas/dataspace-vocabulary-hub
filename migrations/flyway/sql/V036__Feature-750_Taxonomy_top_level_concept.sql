CREATE TABLE "taxonomyVersionHasTopConcept"
     ( "TaxonomyVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("TaxonomyVersion", "SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "taxonomyVersionHasTopConcept_TaxonomyVersion" ON "taxonomyVersionHasTopConcept" ("TaxonomyVersion");
CREATE INDEX "taxonomyVersionHasTopConcept_SkosConcept" ON "taxonomyVersionHasTopConcept" ("SkosConcept");
