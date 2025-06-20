/* ------------------------------------------------------------------------------------------------------------ */
/* Plug specDocumentation                                                                                       */
/*                                                                                                              */
/* attributes:                                                                                                  */
/* I[Specification]/\specDocumentation [Specification*FileObject];specDocumentation [Specification*FileObject]~ */
/* specDocumentation [Specification*FileObject]                                                                 */
/* ------------------------------------------------------------------------------------------------------------ */
CREATE TABLE "specDocumentation"
     ( "Specification" VARCHAR(255) NOT NULL /* OBJECT */
     , "FileObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Specification", "FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specDocumentation_0" ON "specDocumentation" ("Specification");
CREATE INDEX "specDocumentation_1" ON "specDocumentation" ("FileObject");
/* ------------------------------------------- */
/* Plug Specification                          */
/*                                             */
/* attributes:                                 */
/* I[Specification]                            */
/* I[MessageModel]                             */
/* I[Ontology]                                 */
/* I[TechnicalStandard]                        */
/* I[ExternalSpecification]                    */
/* specDescription [Specification*Description] */
/* specIconFile [Specification*FilePath]       */
/* specId [Specification*Identifier]           */
/* specName [Specification*Name]               */
/* specProject [Specification*Project]         */
/* specSeqNr [Specification*SeqNr]             */
/* ------------------------------------------- */
CREATE TABLE "Specification"
     ( "Specification" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "MessageModel" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "Ontology" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "TechnicalStandard" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "ExternalSpecification" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "specDescription" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "specIconFile" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specId" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "specSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , PRIMARY KEY ("Specification")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Specification_0" ON "Specification" ("MessageModel");
CREATE INDEX "Specification_1" ON "Specification" ("Ontology");
CREATE INDEX "Specification_2" ON "Specification" ("TechnicalStandard");
CREATE INDEX "Specification_3" ON "Specification" ("ExternalSpecification");
CREATE INDEX "Specification_4" ON "Specification" ("specIconFile");
CREATE INDEX "Specification_5" ON "Specification" ("specId");
CREATE INDEX "Specification_6" ON "Specification" ("specName");
CREATE INDEX "Specification_7" ON "Specification" ("specProject");
CREATE INDEX "Specification_8" ON "Specification" ("specSeqNr");
/* ----------------------------------------------- */
/* Plug SpecVersion                                */
/*                                                 */
/* attributes:                                     */
/* I[SpecVersion]                                  */
/* I[MessageModelVersion]                          */
/* I[OntologyVersion]                              */
/* I[TechStandardVersion]                          */
/* I[ExternalSpecificationVersion]                 */
/* content [OntologyVersion*HugeContent]           */
/* hasPredecessor [SpecVersion*SpecVersion]        */
/* isBackwardsCompatible [SpecVersion*SpecVersion] */
/* isLocked [SpecVersion*SpecVersion]              */
/* isPublished [SpecVersion*SpecVersion]           */
/* isVersionOf [SpecVersion*Specification]         */
/* lockReq [SpecVersion*SpecVersion]               */
/* rootNode [MessageModelVersion*Message]          */
/* versionId [SpecVersion*VersionId]               */
/* versionStatus [SpecVersion*VersionStatus]       */
/* ----------------------------------------------- */
CREATE TABLE "SpecVersion"
     ( "SpecVersion" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "MessageModelVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "OntologyVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "TechStandardVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "ExternalSpecificationVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "content" MEDIUMTEXT DEFAULT NULL /* HUGEALPHANUMERIC */
     , "hasPredecessor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isBackwardsCompatible" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isLocked" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isPublished" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isVersionOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "lockReq" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "rootNode" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "versionId" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "versionStatus" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SpecVersion_0" ON "SpecVersion" ("MessageModelVersion");
CREATE INDEX "SpecVersion_1" ON "SpecVersion" ("OntologyVersion");
CREATE INDEX "SpecVersion_2" ON "SpecVersion" ("TechStandardVersion");
CREATE INDEX "SpecVersion_3" ON "SpecVersion" ("ExternalSpecificationVersion");
CREATE INDEX "SpecVersion_4" ON "SpecVersion" ("hasPredecessor");
CREATE INDEX "SpecVersion_5" ON "SpecVersion" ("isBackwardsCompatible");
CREATE INDEX "SpecVersion_6" ON "SpecVersion" ("isLocked");
CREATE INDEX "SpecVersion_7" ON "SpecVersion" ("isPublished");
CREATE INDEX "SpecVersion_8" ON "SpecVersion" ("isVersionOf");
CREATE INDEX "SpecVersion_9" ON "SpecVersion" ("lockReq");
CREATE INDEX "SpecVersion_10" ON "SpecVersion" ("rootNode");
CREATE INDEX "SpecVersion_11" ON "SpecVersion" ("versionId");
CREATE INDEX "SpecVersion_12" ON "SpecVersion" ("versionStatus");
/* ---------------------------------------------------------------------------------------------- */
/* Plug specVersionAuthor                                                                         */
/*                                                                                                */
/* attributes:                                                                                    */
/* I[SpecVersion]/\specVersionAuthor [SpecVersion*Person];specVersionAuthor [SpecVersion*Person]~ */
/* specVersionAuthor [SpecVersion*Person]                                                         */
/* ---------------------------------------------------------------------------------------------- */
CREATE TABLE "specVersionAuthor"
     ( "SpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "Person" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SpecVersion", "Person")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specVersionAuthor_0" ON "specVersionAuthor" ("SpecVersion");
CREATE INDEX "specVersionAuthor_1" ON "specVersionAuthor" ("Person");
/* -------------------------------------------------------------------------------------------------------- */
/* Plug specVersionContributor                                                                              */
/*                                                                                                          */
/* attributes:                                                                                              */
/* I[SpecVersion]/\specVersionContributor [SpecVersion*Person];specVersionContributor [SpecVersion*Person]~ */
/* specVersionContributor [SpecVersion*Person]                                                              */
/* -------------------------------------------------------------------------------------------------------- */
CREATE TABLE "specVersionContributor"
     ( "SpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "Person" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SpecVersion", "Person")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specVersionContributor_0" ON "specVersionContributor" ("SpecVersion");
CREATE INDEX "specVersionContributor_1" ON "specVersionContributor" ("Person");
/* -------------------------------------------------------------------------------------------------------------------- */
/* Plug specVersionDocumentation                                                                                        */
/*                                                                                                                      */
/* attributes:                                                                                                          */
/* I[SpecVersion]/\specVersionDocumentation [SpecVersion*FileObject];specVersionDocumentation [SpecVersion*FileObject]~ */
/* specVersionDocumentation [SpecVersion*FileObject]                                                                    */
/* -------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "specVersionDocumentation"
     ( "SpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "FileObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SpecVersion", "FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specVersionDocumentation_0" ON "specVersionDocumentation" ("SpecVersion");
CREATE INDEX "specVersionDocumentation_1" ON "specVersionDocumentation" ("FileObject");

/* ------------- */
/* Plug Identifier */
/*               */
/* attributes:   */
/* I[Identifier] */
/* ------------- */
CREATE TABLE "Identifier"
     ( "Identifier" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Identifier_0" ON "Identifier" ("Identifier");

/* -------------- */
/* Plug HugeContent */
/*                */
/* attributes:    */
/* I[HugeContent] */
/* -------------- */
CREATE TABLE "HugeContent"
     ( "HugeContent" MEDIUMTEXT NOT NULL /* HUGEALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;

/* -------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug usesDefinitionsFrom                                                                                                                     */
/*                                                                                                                                              */
/* attributes:                                                                                                                                  */
/* I[MessageModelVersion]/\usesDefinitionsFrom [MessageModelVersion*OntologyVersion];usesDefinitionsFrom [MessageModelVersion*OntologyVersion]~ */
/* usesDefinitionsFrom [MessageModelVersion*OntologyVersion]                                                                                    */
/* -------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "usesDefinitionsFrom"
     ( "MessageModelVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "OntologyVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("MessageModelVersion", "OntologyVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "usesDefinitionsFrom_0" ON "usesDefinitionsFrom" ("MessageModelVersion");
CREATE INDEX "usesDefinitionsFrom_1" ON "usesDefinitionsFrom" ("OntologyVersion");

/* ------------------------------------------------------------------------------------------------------ */
/* Plug tmpSpec_Standard                                                                                  */
/*                                                                                                        */
/* attributes:                                                                                            */
/* I[Specification]/\tmpSpec_Standard [Specification*Standard];tmpSpec_Standard [Specification*Standard]~ */
/* tmpSpec_Standard [Specification*Standard]                                                              */
/* ------------------------------------------------------------------------------------------------------ */
CREATE TABLE "tmpSpec_Standard"
     ( "Specification" VARCHAR(255) NOT NULL /* OBJECT */
     , "Standard" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Specification", "Standard")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "tmpSpec_Standard_0" ON "tmpSpec_Standard" ("Specification");
CREATE INDEX "tmpSpec_Standard_1" ON "tmpSpec_Standard" ("Standard");
/* -------------------------------------------------------------------------------------------------------------- */
/* Plug tmpSpecVersion_StdVer                                                                                     */
/*                                                                                                                */
/* attributes:                                                                                                    */
/* I[SpecVersion]/\tmpSpecVersion_StdVer [SpecVersion*StdVersion];tmpSpecVersion_StdVer [SpecVersion*StdVersion]~ */
/* tmpSpecVersion_StdVer [SpecVersion*StdVersion]                                                                 */
/* -------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "tmpSpecVersion_StdVer"
     ( "SpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "StdVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SpecVersion", "StdVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "tmpSpecVersion_StdVer_0" ON "tmpSpecVersion_StdVer" ("SpecVersion");
CREATE INDEX "tmpSpecVersion_StdVer_1" ON "tmpSpecVersion_StdVer" ("StdVersion");

/* --------------------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug externalSpecLinks                                                                                                                                    */
/*                                                                                                                                                           */
/* attributes:                                                                                                                                               */
/* I[ExternalSpecificationVersion]/\externalSpecLinks [ExternalSpecificationVersion*LinkObject];externalSpecLinks [ExternalSpecificationVersion*LinkObject]~ */
/* externalSpecLinks [ExternalSpecificationVersion*LinkObject]                                                                                               */
/* --------------------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "externalSpecLinks"
     ( "ExternalSpecificationVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "LinkObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("ExternalSpecificationVersion", "LinkObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "externalSpecLinks_0" ON "externalSpecLinks" ("ExternalSpecificationVersion");
CREATE INDEX "externalSpecLinks_1" ON "externalSpecLinks" ("LinkObject");

/* ---------------------------------------------------------------------------------------------------------- */
/* Plug relatedSpecVersion                                                                                    */
/*                                                                                                            */
/* attributes:                                                                                                */
/* I[SpecVersion]/\relatedSpecVersion [SpecVersion*SpecVersion];relatedSpecVersion [SpecVersion*SpecVersion]~ */
/* relatedSpecVersion [SpecVersion*SpecVersion]                                                               */
/* ---------------------------------------------------------------------------------------------------------- */
CREATE TABLE "relatedSpecVersion"
     ( "SrcSpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtSpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcSpecVersion", "TgtSpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "relatedSpecVersion_0" ON "relatedSpecVersion" ("SrcSpecVersion");
CREATE INDEX "relatedSpecVersion_1" ON "relatedSpecVersion" ("TgtSpecVersion");


-- Artefact table
ALTER TABLE Artefact ADD aboutSpecification VARCHAR(255) DEFAULT NULL AFTER artefactProject;
ALTER TABLE Artefact ADD aboutSpecVersion VARCHAR(255) DEFAULT NULL AFTER aboutSpecification;
CREATE INDEX "Artefact_aboutSpecification" ON "Artefact" ("aboutSpecification");
CREATE INDEX "Artefact_aboutSpecVersion" ON "Artefact" ("aboutSpecVersion");
