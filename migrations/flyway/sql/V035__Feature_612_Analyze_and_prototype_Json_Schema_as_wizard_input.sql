-- Add Specification
ALTER TABLE Specification ADD JsonSchemaSpecification VARCHAR(255) DEFAULT NULL AFTER Taxonomy;
CREATE INDEX "Specification_JsonSchemaSpecification_Index" ON "Specification" ("JsonSchemaSpecification");

-- Add Specification Version and content.
ALTER TABLE SpecVersion ADD JsonSchemaSpecVersion VARCHAR(255) DEFAULT NULL AFTER TaxonomyVersion;
ALTER TABLE SpecVersion ADD externalUrl TEXT DEFAULT NULL AFTER content;
ALTER TABLE SpecVersion ADD localContent MEDIUMTEXT DEFAULT NULL AFTER isVersionOf;
CREATE INDEX "SpecVersion_JsonSchemaSpecVersion_Index" ON "SpecVersion" ("JsonSchemaSpecVersion");

-- Add Json Schema imports to message model version.
CREATE TABLE "usesJsonSchemaDefinitionsFrom"
     ( "MessageModelVersion" VARCHAR(255) NOT NULL
     , "JsonSchemaSpecVersion" VARCHAR(255) NOT NULL
     , PRIMARY KEY ("MessageModelVersion", "JsonSchemaSpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "usesJsonSchemaDefinitionsFrom_0" ON "usesJsonSchemaDefinitionsFrom" ("MessageModelVersion");
CREATE INDEX "usesJsonSchemaDefinitionsFrom_1" ON "usesJsonSchemaDefinitionsFrom" ("JsonSchemaSpecVersion");

-- Add Element JsonPointer
ALTER TABLE Element ADD elmJsonPointer TEXT DEFAULT NULL AFTER elmBaseDatatypeUri;
