
ALTER TABLE "Codelist" ADD migrateToTaxonomy VARCHAR(255) DEFAULT NULL AFTER clNote;
ALTER TABLE "Codelist" ADD tmpCodelistTaxonomy VARCHAR(255) DEFAULT NULL AFTER migrateToTaxonomy;
CREATE INDEX "Codelist_migrateToTaxonomy" ON "Codelist" ("migrateToTaxonomy");
CREATE INDEX "Codelist_tmpCodelistTaxonomy" ON "Codelist" ("tmpCodelistTaxonomy");

ALTER TABLE "CodelistEntry" ADD tmpCLEConcept VARCHAR(255) DEFAULT NULL AFTER cleStatus;
CREATE INDEX "Codelist_tmpCLEConcept" ON "CodelistEntry" ("tmpCLEConcept");

ALTER TABLE "Specification" ADD taxonomyExternalUrl TEXT DEFAULT NULL AFTER specSeqNr;
ALTER TABLE "Specification" ADD taxonomyIsExternal VARCHAR(255) DEFAULT NULL AFTER taxonomyExternalUrl;
ALTER TABLE "Specification" ADD taxonomyIsSubset VARCHAR(255) DEFAULT NULL AFTER taxonomyIsExternal;
CREATE INDEX "Taxonomy_taxonomyIsExternal" ON "Specification" ("taxonomyIsExternal");
CREATE INDEX "Taxonomy_taxonomyIsSubset" ON "Specification" ("taxonomyIsSubset");

ALTER TABLE "SkosConcept" ADD dateAdded DATE DEFAULT NULL AFTER conceptLocalName;
ALTER TABLE "SkosConcept" ADD dateRemoved DATE DEFAULT NULL AFTER dateAdded;
CREATE INDEX "SkosConcept_dateAdded" ON "SkosConcept" ("dateAdded");
CREATE INDEX "SkosConcept_dateRemoved" ON "SkosConcept" ("dateRemoved");

CREATE TABLE "taxonomyIsUnionOf"
     ( "SrcTaxonomy" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtTaxonomy" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcTaxonomy", "TgtTaxonomy")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "taxonomyIsUnionOf_0" ON "taxonomyIsUnionOf" ("SrcTaxonomy");
CREATE INDEX "taxonomyIsUnionOf_1" ON "taxonomyIsUnionOf" ("TgtTaxonomy");

CREATE TABLE "conceptNote"
     ( "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "Note" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SkosConcept", "Note")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "conceptNote_0" ON "conceptNote" ("SkosConcept");
CREATE INDEX "conceptNote_1" ON "conceptNote" ("Note");

ALTER TABLE "SpecVersion" ADD autoAdd VARCHAR(255) DEFAULT NULL AFTER TaxonomyVersion;
CREATE INDEX "SpecVersion_autoAdd" ON "SpecVersion" ("autoAdd");
