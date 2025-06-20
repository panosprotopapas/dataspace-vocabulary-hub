ALTER TABLE Specification ADD Taxonomy VARCHAR(255) DEFAULT NULL AFTER ExternalSpecification;
ALTER TABLE Specification ADD taxonomyURI VARCHAR(255) DEFAULT NULL AFTER specSeqNr;
CREATE INDEX "Specification_Taxonomy" ON "Specification" ("Taxonomy");
CREATE INDEX "Specification_taxonomyURI" ON "Specification" ("taxonomyURI");

ALTER TABLE SpecVersion ADD TaxonomyVersion VARCHAR(255) DEFAULT NULL AFTER ExternalSpecificationVersion;
ALTER TABLE SpecVersion ADD taxonomyVersionURI VARCHAR(255) DEFAULT NULL AFTER rootNode;
CREATE INDEX "SpecVersion_TaxonomyVersion" ON "SpecVersion" ("TaxonomyVersion");
CREATE INDEX "SpecVersion_taxonomyVersionURI" ON "SpecVersion" ("taxonomyVersionURI");

CREATE TABLE "SkosConcept"
     ( "SkosConcept" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "conceptLocalName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "dctReferences" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "skosDefinition" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "skosInScheme" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "skosPrefLabel" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SkosConcept_0" ON "SkosConcept" ("conceptLocalName");
CREATE INDEX "SkosConcept_1" ON "SkosConcept" ("skosInScheme");
CREATE INDEX "SkosConcept_2" ON "SkosConcept" ("skosPrefLabel");

CREATE TABLE "skosNarrower"
     ( "SrcSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcSkosConcept", "TgtSkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosNarrower_0" ON "skosNarrower" ("SrcSkosConcept");
CREATE INDEX "skosNarrower_1" ON "skosNarrower" ("TgtSkosConcept");

CREATE TABLE "skosBroader"
     ( "SrcSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcSkosConcept", "TgtSkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosBroader_0" ON "skosBroader" ("SrcSkosConcept");
CREATE INDEX "skosBroader_1" ON "skosBroader" ("TgtSkosConcept");

CREATE TABLE "skosAltLabel"
     ( "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "Label" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SkosConcept", "Label")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosAltLabel_0" ON "skosAltLabel" ("SkosConcept");
CREATE INDEX "skosAltLabel_1" ON "skosAltLabel" ("Label");

CREATE TABLE "taxonomyVersionContainsSkosConcept"
     ( "TaxonomyVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("TaxonomyVersion", "SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "taxonomyVersionContainsSkosConcept_0" ON "taxonomyVersionContainsSkosConcept" ("TaxonomyVersion");
CREATE INDEX "taxonomyVersionContainsSkosConcept_1" ON "taxonomyVersionContainsSkosConcept" ("SkosConcept");

