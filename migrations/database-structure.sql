/*
********************************************************************************
Ampersand compiler version is removed for CI check to work
********************************************************************************
*/
/*
********************************************************************************
***                        Database structure queries                        ***
********************************************************************************
*/
/* -------------------------------------------------------------------------- */
/* Plug accAllowedRoles                                                       */
/*                                                                            */
/* attributes:                                                                */
/* I[Account]/\accAllowedRoles [Account*Role];accAllowedRoles [Account*Role]~ */
/* accAllowedRoles [Account*Role]                                             */
/* -------------------------------------------------------------------------- */
CREATE TABLE "accAllowedRoles"
     ( "Account" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Account", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "accAllowedRoles_0" ON "accAllowedRoles" ("Account");
CREATE INDEX "accAllowedRoles_1" ON "accAllowedRoles" ("Role");
/* -------------------------------------------------------------------------- */
/* Plug accDefaultRoles                                                       */
/*                                                                            */
/* attributes:                                                                */
/* I[Account]/\accDefaultRoles [Account*Role];accDefaultRoles [Account*Role]~ */
/* accDefaultRoles [Account*Role]                                             */
/* -------------------------------------------------------------------------- */
CREATE TABLE "accDefaultRoles"
     ( "Account" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Account", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "accDefaultRoles_0" ON "accDefaultRoles" ("Account");
CREATE INDEX "accDefaultRoles_1" ON "accDefaultRoles" ("Role");
/* ---------------------------------------------------------------------------------------- */
/* Plug accLoginTimestamps                                                                  */
/*                                                                                          */
/* attributes:                                                                              */
/* I[Account]/\accLoginTimestamps [Account*DateTime];accLoginTimestamps [Account*DateTime]~ */
/* accLoginTimestamps [Account*DateTime]                                                    */
/* ---------------------------------------------------------------------------------------- */
CREATE TABLE "accLoginTimestamps"
     ( "Account" VARCHAR(255) NOT NULL /* OBJECT */
     , "DateTime" DATETIME NOT NULL /* DATETIME */
     , PRIMARY KEY ("Account", "DateTime")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "accLoginTimestamps_0" ON "accLoginTimestamps" ("Account");
CREATE INDEX "accLoginTimestamps_1" ON "accLoginTimestamps" ("DateTime");
/* ----------------------------------------------- */
/* Plug Account                                    */
/*                                                 */
/* attributes:                                     */
/* I[Account]                                      */
/* accDisplayName [Account*UserID]                 */
/* accMostRecentLogin [Account*DateTime]           */
/* accOrg [Account*Organization]                   */
/* accPassword [Account*Password]                  */
/* accPerson [Account*Person]                      */
/* accUserid [Account*UserID]                      */
/* accountProcessedByExecEngine [Account*Account]  */
/* defaultNotifConfig [Account*NotificationConfig] */
/* ----------------------------------------------- */
CREATE TABLE "Account"
     ( "Account" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "accDisplayName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "accMostRecentLogin" DATETIME DEFAULT NULL /* DATETIME */
     , "accOrg" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "accPassword" VARCHAR(255) DEFAULT NULL /* PASSWORD */
     , "accPerson" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "accUserid" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "accountProcessedByExecEngine" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "defaultNotifConfig" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("Account")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Account_0" ON "Account" ("accDisplayName");
CREATE INDEX "Account_1" ON "Account" ("accMostRecentLogin");
CREATE INDEX "Account_2" ON "Account" ("accOrg");
CREATE INDEX "Account_3" ON "Account" ("accPerson");
CREATE INDEX "Account_4" ON "Account" ("accUserid");
CREATE INDEX "Account_5" ON "Account" ("accountProcessedByExecEngine");
CREATE INDEX "Account_6" ON "Account" ("defaultNotifConfig");
/* ---------------------------------------------------------------------------------------------- */
/* Plug accountSubscription                                                                       */
/*                                                                                                */
/* attributes:                                                                                    */
/* I[Account]/\accountSubscription [Account*Identifier];accountSubscription [Account*Identifier]~ */
/* accountSubscription [Account*Identifier]                                                       */
/* ---------------------------------------------------------------------------------------------- */
CREATE TABLE "accountSubscription"
     ( "Account" VARCHAR(255) NOT NULL /* OBJECT */
     , "Identifier" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Account", "Identifier")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "accountSubscription_0" ON "accountSubscription" ("Account");
CREATE INDEX "accountSubscription_1" ON "accountSubscription" ("Identifier");
/* -------------------------------------------- */
/* Plug ActionPoint                             */
/*                                              */
/* attributes:                                  */
/* I[ActionPoint]                               */
/* apDateCreated [ActionPoint*Date]             */
/* apDescription [ActionPoint*Description]      */
/* apDone [ActionPoint*ActionPoint]             */
/* apDueDate [ActionPoint*Date]                 */
/* apForAllGrpMembers [ActionPoint*ActionPoint] */
/* apMeeting [ActionPoint*Meeting]              */
/* -------------------------------------------- */
CREATE TABLE "ActionPoint"
     ( "ActionPoint" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "apDateCreated" DATE DEFAULT NULL /* DATE */
     , "apDescription" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "apDone" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "apDueDate" DATE DEFAULT NULL /* DATE */
     , "apForAllGrpMembers" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "apMeeting" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("ActionPoint")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ActionPoint_0" ON "ActionPoint" ("apDateCreated");
CREATE INDEX "ActionPoint_1" ON "ActionPoint" ("apDone");
CREATE INDEX "ActionPoint_2" ON "ActionPoint" ("apDueDate");
CREATE INDEX "ActionPoint_3" ON "ActionPoint" ("apForAllGrpMembers");
CREATE INDEX "ActionPoint_4" ON "ActionPoint" ("apMeeting");
/* -------------------------------------------------------------------------------------- */
/* Plug addGroupMember                                                                    */
/*                                                                                        */
/* attributes:                                                                            */
/* I[Group]/\addGroupMember [Group*Representative];addGroupMember [Group*Representative]~ */
/* addGroupMember [Group*Representative]                                                  */
/* -------------------------------------------------------------------------------------- */
CREATE TABLE "addGroupMember"
     ( "Group" VARCHAR(255) NOT NULL /* OBJECT */
     , "Representative" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Group", "Representative")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "addGroupMember_0" ON "addGroupMember" ("Group");
CREATE INDEX "addGroupMember_1" ON "addGroupMember" ("Representative");
/* ------------------------------------------------------------------------------------------------ */
/* Plug addMeetingMember                                                                            */
/*                                                                                                  */
/* attributes:                                                                                      */
/* I[Meeting]/\addMeetingMember [Meeting*Representative];addMeetingMember [Meeting*Representative]~ */
/* addMeetingMember [Meeting*Representative]                                                        */
/* ------------------------------------------------------------------------------------------------ */
CREATE TABLE "addMeetingMember"
     ( "Meeting" VARCHAR(255) NOT NULL /* OBJECT */
     , "Representative" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Meeting", "Representative")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "addMeetingMember_0" ON "addMeetingMember" ("Meeting");
CREATE INDEX "addMeetingMember_1" ON "addMeetingMember" ("Representative");
/* ------------------------------------------------------------------------------------------ */
/* Plug apOwner                                                                               */
/*                                                                                            */
/* attributes:                                                                                */
/* I[ActionPoint]/\apOwner [ActionPoint*Representative];apOwner [ActionPoint*Representative]~ */
/* apOwner [ActionPoint*Representative]                                                       */
/* ------------------------------------------------------------------------------------------ */
CREATE TABLE "apOwner"
     ( "ActionPoint" VARCHAR(255) NOT NULL /* OBJECT */
     , "Representative" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("ActionPoint", "Representative")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "apOwner_0" ON "apOwner" ("ActionPoint");
CREATE INDEX "apOwner_1" ON "apOwner" ("Representative");
/* ------------------------------------------- */
/* Plug Artefact                               */
/*                                             */
/* attributes:                                 */
/* I[Artefact]                                 */
/* aboutCodelist [Artefact*Codelist]           */
/* aboutElement [Artefact*Element]             */
/* aboutSkosConcept [Artefact*SkosConcept]     */
/* aboutSpecVersion [Artefact*SpecVersion]     */
/* aboutSpecification [Artefact*Specification] */
/* artefactProject [Artefact*Project]          */
/* createdAt [Artefact*DateTime]               */
/* createdBy [Artefact*Account]                */
/* mngmtNote [Artefact*Note]                   */
/* ------------------------------------------- */
CREATE TABLE "Artefact"
     ( "Artefact" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "aboutCodelist" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "aboutElement" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "aboutSkosConcept" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "aboutSpecVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "aboutSpecification" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "artefactProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "createdAt" DATETIME DEFAULT NULL /* DATETIME */
     , "createdBy" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "mngmtNote" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("Artefact")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Artefact_0" ON "Artefact" ("aboutCodelist");
CREATE INDEX "Artefact_1" ON "Artefact" ("aboutElement");
CREATE INDEX "Artefact_2" ON "Artefact" ("aboutSkosConcept");
CREATE INDEX "Artefact_3" ON "Artefact" ("aboutSpecVersion");
CREATE INDEX "Artefact_4" ON "Artefact" ("aboutSpecification");
CREATE INDEX "Artefact_5" ON "Artefact" ("artefactProject");
CREATE INDEX "Artefact_6" ON "Artefact" ("createdAt");
CREATE INDEX "Artefact_7" ON "Artefact" ("createdBy");
/* --------------------------------------------------------------------------------------- */
/* Plug artefactLabel                                                                      */
/*                                                                                         */
/* attributes:                                                                             */
/* I[Artefact]/\artefactLabel [Artefact*LabelObject];artefactLabel [Artefact*LabelObject]~ */
/* artefactLabel [Artefact*LabelObject]                                                    */
/* --------------------------------------------------------------------------------------- */
CREATE TABLE "artefactLabel"
     ( "Artefact" VARCHAR(255) NOT NULL /* OBJECT */
     , "LabelObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Artefact", "LabelObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "artefactLabel_0" ON "artefactLabel" ("Artefact");
CREATE INDEX "artefactLabel_1" ON "artefactLabel" ("LabelObject");
/* ------------- */
/* Plug BRCategory */
/*               */
/* attributes:   */
/* I[BRCategory] */
/* ------------- */
CREATE TABLE "BRCategory"
     ( "BRCategory" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("BRCategory")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------- */
/* Plug BRFlag */
/*             */
/* attributes: */
/* I[BRFlag]   */
/* ----------- */
CREATE TABLE "BRFlag"
     ( "BRFlag" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("BRFlag")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------- */
/* Plug BRID   */
/*             */
/* attributes: */
/* I[BRID]     */
/* ----------- */
CREATE TABLE "BRID"
     ( "BRID" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "BRID_0" ON "BRID" ("BRID");
/* ------------------------------------ */
/* Plug BusinessRule                    */
/*                                      */
/* attributes:                          */
/* I[BusinessRule]                      */
/* brCategory [BusinessRule*BRCategory] */
/* brFlag [BusinessRule*BRFlag]         */
/* brId [BusinessRule*BRID]             */
/* brNatLang [BusinessRule*Description] */
/* brPurpose [BusinessRule*Description] */
/* locked [BusinessRule*BusinessRule]   */
/* ------------------------------------ */
CREATE TABLE "BusinessRule"
     ( "BusinessRule" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "brCategory" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "brFlag" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "brId" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "brNatLang" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "brPurpose" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "locked" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("BusinessRule")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "BusinessRule_0" ON "BusinessRule" ("brCategory");
CREATE INDEX "BusinessRule_1" ON "BusinessRule" ("brFlag");
CREATE INDEX "BusinessRule_2" ON "BusinessRule" ("brId");
CREATE INDEX "BusinessRule_3" ON "BusinessRule" ("locked");
/* ---------------------------------------------------------------------------- */
/* Plug cleNote                                                                 */
/*                                                                              */
/* attributes:                                                                  */
/* I[CodelistEntry]/\cleNote [CodelistEntry*Note];cleNote [CodelistEntry*Note]~ */
/* cleNote [CodelistEntry*Note]                                                 */
/* ---------------------------------------------------------------------------- */
CREATE TABLE "cleNote"
     ( "CodelistEntry" VARCHAR(255) NOT NULL /* OBJECT */
     , "Note" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "cleNote_0" ON "cleNote" ("CodelistEntry");
/* ------------ */
/* Plug CLEStatus */
/*              */
/* attributes:  */
/* I[CLEStatus] */
/* ------------ */
CREATE TABLE "CLEStatus"
     ( "CLEStatus" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("CLEStatus")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------------------------------------------------------------------------- */
/* Plug clIsUnionOf                                                              */
/*                                                                               */
/* attributes:                                                                   */
/* I[Codelist]/\clIsUnionOf [Codelist*Codelist];clIsUnionOf [Codelist*Codelist]~ */
/* clIsUnionOf [Codelist*Codelist]                                               */
/* ----------------------------------------------------------------------------- */
CREATE TABLE "clIsUnionOf"
     ( "SrcCodelist" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtCodelist" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcCodelist", "TgtCodelist")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "clIsUnionOf_0" ON "clIsUnionOf" ("SrcCodelist");
CREATE INDEX "clIsUnionOf_1" ON "clIsUnionOf" ("TgtCodelist");
/* ----------- */
/* Plug Code   */
/*             */
/* attributes: */
/* I[Code]     */
/* ----------- */
CREATE TABLE "Code"
     ( "Code" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Code_0" ON "Code" ("Code");
/* ------------ */
/* Plug CodeBlock */
/*              */
/* attributes:  */
/* I[CodeBlock] */
/* ------------ */
CREATE TABLE "CodeBlock"
     ( "CodeBlock" MEDIUMTEXT NOT NULL /* HUGEALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------------------------------- */
/* Plug Codelist                           */
/*                                         */
/* attributes:                             */
/* I[Codelist]                             */
/* clExternalUrl [Codelist*URL]            */
/* clGovOrg [Codelist*Organization]        */
/* clIsExternal [Codelist*Codelist]        */
/* clIsSubset [Codelist*Codelist]          */
/* clLastUpdate [Codelist*Date]            */
/* clName [Codelist*CLName]                */
/* clNote [Codelist*Note]                  */
/* migrateToTaxonomy [Codelist*Codelist]   */
/* tmpCodelistTaxonomy [Codelist*Taxonomy] */
/* --------------------------------------- */
CREATE TABLE "Codelist"
     ( "Codelist" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "clExternalUrl" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "clGovOrg" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "clIsExternal" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "clIsSubset" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "clLastUpdate" DATE DEFAULT NULL /* DATE */
     , "clName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "clNote" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "migrateToTaxonomy" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tmpCodelistTaxonomy" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("Codelist")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Codelist_0" ON "Codelist" ("clGovOrg");
CREATE INDEX "Codelist_1" ON "Codelist" ("clIsExternal");
CREATE INDEX "Codelist_2" ON "Codelist" ("clIsSubset");
CREATE INDEX "Codelist_3" ON "Codelist" ("clLastUpdate");
CREATE INDEX "Codelist_4" ON "Codelist" ("clName");
CREATE INDEX "Codelist_5" ON "Codelist" ("migrateToTaxonomy");
CREATE INDEX "Codelist_6" ON "Codelist" ("tmpCodelistTaxonomy");
/* ------------------------------------------ */
/* Plug CodelistEntry                         */
/*                                            */
/* attributes:                                */
/* I[CodelistEntry]                           */
/* cleCode [CodelistEntry*Code]               */
/* cleCodelist [CodelistEntry*Codelist]       */
/* cleDateAdded [CodelistEntry*Date]          */
/* cleDateRemoved [CodelistEntry*Date]        */
/* cleDescription [CodelistEntry*Description] */
/* cleReportedBy [CodelistEntry*Organization] */
/* cleStatus [CodelistEntry*CLEStatus]        */
/* tmpCLEConcept [CodelistEntry*SkosConcept]  */
/* ------------------------------------------ */
CREATE TABLE "CodelistEntry"
     ( "CodelistEntry" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "cleCode" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "cleCodelist" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cleDateAdded" DATE DEFAULT NULL /* DATE */
     , "cleDateRemoved" DATE DEFAULT NULL /* DATE */
     , "cleDescription" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "cleReportedBy" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cleStatus" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tmpCLEConcept" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("CodelistEntry")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "CodelistEntry_0" ON "CodelistEntry" ("cleCode");
CREATE INDEX "CodelistEntry_1" ON "CodelistEntry" ("cleCodelist");
CREATE INDEX "CodelistEntry_2" ON "CodelistEntry" ("cleDateAdded");
CREATE INDEX "CodelistEntry_3" ON "CodelistEntry" ("cleDateRemoved");
CREATE INDEX "CodelistEntry_4" ON "CodelistEntry" ("cleReportedBy");
CREATE INDEX "CodelistEntry_5" ON "CodelistEntry" ("cleStatus");
CREATE INDEX "CodelistEntry_6" ON "CodelistEntry" ("tmpCLEConcept");
/* ----------- */
/* Plug Color  */
/*             */
/* attributes: */
/* I[Color]    */
/* ----------- */
CREATE TABLE "Color"
     ( "Color" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Color_0" ON "Color" ("Color");
/* --------------------- */
/* Plug Community        */
/*                       */
/* attributes:           */
/* I[Community]          */
/* name [Community*Name] */
/* --------------------- */
CREATE TABLE "Community"
     ( "Community" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Community")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Community_0" ON "Community" ("name");
/* ------------------------------------------------------------------------------ */
/* Plug conceptNote                                                               */
/*                                                                                */
/* attributes:                                                                    */
/* I[SkosConcept]/\conceptNote [SkosConcept*Note];conceptNote [SkosConcept*Note]~ */
/* conceptNote [SkosConcept*Note]                                                 */
/* ------------------------------------------------------------------------------ */
CREATE TABLE "conceptNote"
     ( "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "Note" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "conceptNote_0" ON "conceptNote" ("SkosConcept");
/* ----------- */
/* Plug Content */
/*             */
/* attributes: */
/* I[Content]  */
/* ----------- */
CREATE TABLE "Content"
     ( "Content" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------------------------- */
/* Plug CRPost                   */
/*                               */
/* attributes:                   */
/* I[CRPost]                     */
/* crpConcerns [CRPost*Issue]    */
/* crpDateCreated [CRPost*Date]  */
/* crpPost [CRPost*Post]         */
/* crpSubmitter [CRPost*Account] */
/* ----------------------------- */
CREATE TABLE "CRPost"
     ( "CRPost" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "crpConcerns" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "crpDateCreated" DATE DEFAULT NULL /* DATE */
     , "crpPost" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "crpSubmitter" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("CRPost")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "CRPost_0" ON "CRPost" ("crpConcerns");
CREATE INDEX "CRPost_1" ON "CRPost" ("crpDateCreated");
CREATE INDEX "CRPost_2" ON "CRPost" ("crpSubmitter");
/* ----------- */
/* Plug Date   */
/*             */
/* attributes: */
/* I[Date]     */
/* ----------- */
CREATE TABLE "Date"
     ( "Date" DATE NOT NULL /* DATE */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Date_0" ON "Date" ("Date");
/* ----------- */
/* Plug DateTime */
/*             */
/* attributes: */
/* I[DateTime] */
/* ----------- */
CREATE TABLE "DateTime"
     ( "DateTime" DATETIME NOT NULL /* DATETIME */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "DateTime_0" ON "DateTime" ("DateTime");
/* ------------- */
/* Plug Definition */
/*               */
/* attributes:   */
/* I[Definition] */
/* ------------- */
CREATE TABLE "Definition"
     ( "Definition" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------- */
/* Plug Description */
/*                */
/* attributes:    */
/* I[Description] */
/* -------------- */
CREATE TABLE "Description"
     ( "Description" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ------------- */
/* Plug DigestType */
/*               */
/* attributes:   */
/* I[DigestType] */
/* ------------- */
CREATE TABLE "DigestType"
     ( "DigestType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("DigestType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ------------------------------------------------------- */
/* Plug DiscussionPost                                     */
/*                                                         */
/* attributes:                                             */
/* I[DiscussionPost]                                       */
/* dpAbout [DiscussionPost*Artefact]                       */
/* dpClosed [DiscussionPost*DiscussionPost]                */
/* dpContent [DiscussionPost*Content]                      */
/* dpDateCreated [DiscussionPost*Date]                     */
/* dpId [DiscussionPost*DPID_AI]                           */
/* dpProcessedByExecEngine [DiscussionPost*DiscussionPost] */
/* dpReplyOf [DiscussionPost*DiscussionPost]               */
/* dpSubmitter [DiscussionPost*Account]                    */
/* ------------------------------------------------------- */
CREATE TABLE "DiscussionPost"
     ( "DiscussionPost" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "dpAbout" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dpClosed" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dpContent" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "dpDateCreated" DATE DEFAULT NULL /* DATE */
     , "dpId" BIGINT DEFAULT NULL /* INTEGER */
     , "dpProcessedByExecEngine" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dpReplyOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dpSubmitter" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("DiscussionPost")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "DiscussionPost_0" ON "DiscussionPost" ("dpAbout");
CREATE INDEX "DiscussionPost_1" ON "DiscussionPost" ("dpClosed");
CREATE INDEX "DiscussionPost_2" ON "DiscussionPost" ("dpDateCreated");
CREATE INDEX "DiscussionPost_3" ON "DiscussionPost" ("dpId");
CREATE INDEX "DiscussionPost_4" ON "DiscussionPost" ("dpProcessedByExecEngine");
CREATE INDEX "DiscussionPost_5" ON "DiscussionPost" ("dpReplyOf");
CREATE INDEX "DiscussionPost_6" ON "DiscussionPost" ("dpSubmitter");
/* ----------- */
/* Plug Domain */
/*             */
/* attributes: */
/* I[Domain]   */
/* ----------- */
CREATE TABLE "Domain"
     ( "Domain" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Domain_0" ON "Domain" ("Domain");
/* ----------- */
/* Plug DPID_AI */
/*             */
/* attributes: */
/* I[DPID_AI]  */
/* ----------- */
CREATE TABLE "DPID_AI"
     ( "DPID_AI" BIGINT NOT NULL /* INTEGER */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "DPID_AI_0" ON "DPID_AI" ("DPID_AI");
/* --------------------------------------------------------------------------------- */
/* Plug dpLabel                                                                      */
/*                                                                                   */
/* attributes:                                                                       */
/* I[DiscussionPost]/\dpLabel [DiscussionPost*Label];dpLabel [DiscussionPost*Label]~ */
/* dpLabel [DiscussionPost*Label]                                                    */
/* --------------------------------------------------------------------------------- */
CREATE TABLE "dpLabel"
     ( "DiscussionPost" VARCHAR(255) NOT NULL /* OBJECT */
     , "Label" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("DiscussionPost", "Label")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "dpLabel_0" ON "dpLabel" ("DiscussionPost");
CREATE INDEX "dpLabel_1" ON "dpLabel" ("Label");
/* ---------------------------------------------- */
/* Plug Element                                   */
/*                                                */
/* attributes:                                    */
/* I[Element]                                     */
/* I[Message]                                     */
/* cpExampleFromPred [Element*Element]            */
/* cpFromPredProcessed [Element*Element]          */
/* cpMetadataFromPred [Element*Element]           */
/* cpNotesFromPred [Element*Element]              */
/* elmAllowAdditionalProperties [Element*Element] */
/* elmBaseDatatypeUri [Element*URI]               */
/* elmClassUri [Element*URI]                      */
/* elmDefinition [Element*Definition]             */
/* elmExactLength [Element*Integer]               */
/* elmFixedValue [Element*Value]                  */
/* elmFractionDigits [Element*Integer]            */
/* elmGDPRFlag [Element*Element]                  */
/* elmGDPRNote [Element*Note]                     */
/* elmHasPred [Element*Element]                   */
/* elmIsAttribute [Element*Element]               */
/* elmIsLocked [Element*Element]                  */
/* elmIsPartOf [Element*Message]                  */
/* elmIsRef [Element*Element]                     */
/* elmIsSubOf [Element*Element]                   */
/* elmIsVisible [Element*Element]                 */
/* elmJsonPointer [Element*Path]                  */
/* elmLabel [Element*Name]                        */
/* elmMaxExclusive [Element*Float]                */
/* elmMaxInclusive [Element*Float]                */
/* elmMaxLength [Element*Integer]                 */
/* elmMinExclusive [Element*Float]                */
/* elmMinInclusive [Element*Float]                */
/* elmMinLength [Element*Integer]                 */
/* elmMultMax [Element*Multiplicity]              */
/* elmMultMin [Element*Multiplicity]              */
/* elmName [Element*Name]                         */
/* elmNamespace [Element*URI]                     */
/* elmPropertyUri [Element*URI]                   */
/* elmRefTo [Element*Message]                     */
/* elmSeqNr [Element*SeqNr]                       */
/* elmTextPattern [Element*Regex]                 */
/* elmTotalDigits [Element*Integer]               */
/* elmXPath [Element*XMLPath]                     */
/* rootSchema [Message*XSDFile]                   */
/* useMessageNsAsElmNs [Message*Message]          */
/* ---------------------------------------------- */
CREATE TABLE "Element"
     ( "Element" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "Message" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cpExampleFromPred" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cpFromPredProcessed" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cpMetadataFromPred" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "cpNotesFromPred" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmAllowAdditionalProperties" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmBaseDatatypeUri" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmClassUri" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmDefinition" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "elmExactLength" BIGINT DEFAULT NULL /* INTEGER */
     , "elmFixedValue" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmFractionDigits" BIGINT DEFAULT NULL /* INTEGER */
     , "elmGDPRFlag" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmGDPRNote" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "elmHasPred" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsAttribute" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsLocked" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsPartOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsRef" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsSubOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmIsVisible" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmJsonPointer" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "elmLabel" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmMaxExclusive" FLOAT DEFAULT NULL /* FLOAT */
     , "elmMaxInclusive" FLOAT DEFAULT NULL /* FLOAT */
     , "elmMaxLength" BIGINT DEFAULT NULL /* INTEGER */
     , "elmMinExclusive" FLOAT DEFAULT NULL /* FLOAT */
     , "elmMinInclusive" FLOAT DEFAULT NULL /* FLOAT */
     , "elmMinLength" BIGINT DEFAULT NULL /* INTEGER */
     , "elmMultMax" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmMultMin" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmNamespace" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmPropertyUri" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "elmRefTo" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "elmSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , "elmTextPattern" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "elmTotalDigits" BIGINT DEFAULT NULL /* INTEGER */
     , "elmXPath" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "rootSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "useMessageNsAsElmNs" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("Element")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Element_0" ON "Element" ("Message");
CREATE INDEX "Element_1" ON "Element" ("cpExampleFromPred");
CREATE INDEX "Element_2" ON "Element" ("cpFromPredProcessed");
CREATE INDEX "Element_3" ON "Element" ("cpMetadataFromPred");
CREATE INDEX "Element_4" ON "Element" ("cpNotesFromPred");
CREATE INDEX "Element_5" ON "Element" ("elmAllowAdditionalProperties");
CREATE INDEX "Element_6" ON "Element" ("elmBaseDatatypeUri");
CREATE INDEX "Element_7" ON "Element" ("elmClassUri");
CREATE INDEX "Element_8" ON "Element" ("elmExactLength");
CREATE INDEX "Element_9" ON "Element" ("elmFixedValue");
CREATE INDEX "Element_10" ON "Element" ("elmFractionDigits");
CREATE INDEX "Element_11" ON "Element" ("elmGDPRFlag");
CREATE INDEX "Element_12" ON "Element" ("elmHasPred");
CREATE INDEX "Element_13" ON "Element" ("elmIsAttribute");
CREATE INDEX "Element_14" ON "Element" ("elmIsLocked");
CREATE INDEX "Element_15" ON "Element" ("elmIsPartOf");
CREATE INDEX "Element_16" ON "Element" ("elmIsRef");
CREATE INDEX "Element_17" ON "Element" ("elmIsSubOf");
CREATE INDEX "Element_18" ON "Element" ("elmIsVisible");
CREATE INDEX "Element_19" ON "Element" ("elmLabel");
CREATE INDEX "Element_20" ON "Element" ("elmMaxLength");
CREATE INDEX "Element_21" ON "Element" ("elmMinLength");
CREATE INDEX "Element_22" ON "Element" ("elmMultMax");
CREATE INDEX "Element_23" ON "Element" ("elmMultMin");
CREATE INDEX "Element_24" ON "Element" ("elmName");
CREATE INDEX "Element_25" ON "Element" ("elmNamespace");
CREATE INDEX "Element_26" ON "Element" ("elmPropertyUri");
CREATE INDEX "Element_27" ON "Element" ("elmRefTo");
CREATE INDEX "Element_28" ON "Element" ("elmSeqNr");
CREATE INDEX "Element_29" ON "Element" ("elmTotalDigits");
CREATE INDEX "Element_30" ON "Element" ("rootSchema");
CREATE INDEX "Element_31" ON "Element" ("useMessageNsAsElmNs");
/* ---------------------------------------------------- */
/* Plug ElementMapping                                  */
/*                                                      */
/* attributes:                                          */
/* I[ElementMapping]                                    */
/* partOfMessageMapping [ElementMapping*MessageMapping] */
/* srcOfMapping [ElementMapping*Element]                */
/* tgtOfMapping [ElementMapping*LinkObject]             */
/* tgtOfMappingLocal [ElementMapping*Element]           */
/* ---------------------------------------------------- */
CREATE TABLE "ElementMapping"
     ( "ElementMapping" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "partOfMessageMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "srcOfMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tgtOfMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tgtOfMappingLocal" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("ElementMapping")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ElementMapping_0" ON "ElementMapping" ("partOfMessageMapping");
CREATE INDEX "ElementMapping_1" ON "ElementMapping" ("srcOfMapping");
CREATE INDEX "ElementMapping_2" ON "ElementMapping" ("tgtOfMapping");
CREATE INDEX "ElementMapping_3" ON "ElementMapping" ("tgtOfMappingLocal");
/* ------------------------------------------------------------------------------ */
/* Plug elmAllowedValues                                                          */
/*                                                                                */
/* attributes:                                                                    */
/* I[Element]/\elmAllowedValues [Element*Value];elmAllowedValues [Element*Value]~ */
/* elmAllowedValues [Element*Value]                                               */
/* ------------------------------------------------------------------------------ */
CREATE TABLE "elmAllowedValues"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "Value" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Element", "Value")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmAllowedValues_0" ON "elmAllowedValues" ("Element");
CREATE INDEX "elmAllowedValues_1" ON "elmAllowedValues" ("Value");
/* ---------------------------------------------------------------------- */
/* Plug elmBR                                                             */
/*                                                                        */
/* attributes:                                                            */
/* I[Element]/\elmBR [Element*BusinessRule];elmBR [Element*BusinessRule]~ */
/* elmBR [Element*BusinessRule]                                           */
/* ---------------------------------------------------------------------- */
CREATE TABLE "elmBR"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "BusinessRule" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Element", "BusinessRule")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmBR_0" ON "elmBR" ("Element");
CREATE INDEX "elmBR_1" ON "elmBR" ("BusinessRule");
/* -------------------------------------------------------------------------- */
/* Plug elmCodelist                                                           */
/*                                                                            */
/* attributes:                                                                */
/* I[Element]/\elmCodelist [Element*Codelist];elmCodelist [Element*Codelist]~ */
/* elmCodelist [Element*Codelist]                                             */
/* -------------------------------------------------------------------------- */
CREATE TABLE "elmCodelist"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "Codelist" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Element", "Codelist")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmCodelist_0" ON "elmCodelist" ("Element");
CREATE INDEX "elmCodelist_1" ON "elmCodelist" ("Codelist");
/* ---------------------------------------------------------------------------------------------- */
/* Plug elmExampleObject                                                                          */
/*                                                                                                */
/* attributes:                                                                                    */
/* I[Element]/\elmExampleObject [Element*ExampleObject];elmExampleObject [Element*ExampleObject]~ */
/* elmExampleObject [Element*ExampleObject]                                                       */
/* ---------------------------------------------------------------------------------------------- */
CREATE TABLE "elmExampleObject"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "ExampleObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Element", "ExampleObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmExampleObject_0" ON "elmExampleObject" ("Element");
CREATE INDEX "elmExampleObject_1" ON "elmExampleObject" ("ExampleObject");
/* ---------------------------------------------------------------------------- */
/* Plug elmExampleValue                                                         */
/*                                                                              */
/* attributes:                                                                  */
/* I[Element]/\elmExampleValue [Element*Value];elmExampleValue [Element*Value]~ */
/* elmExampleValue [Element*Value]                                              */
/* ---------------------------------------------------------------------------- */
CREATE TABLE "elmExampleValue"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "Value" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Element", "Value")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmExampleValue_0" ON "elmExampleValue" ("Element");
CREATE INDEX "elmExampleValue_1" ON "elmExampleValue" ("Value");
/* ---------------------------------------------------------- */
/* Plug elmNote                                               */
/*                                                            */
/* attributes:                                                */
/* I[Element]/\elmNote [Element*Note];elmNote [Element*Note]~ */
/* elmNote [Element*Note]                                     */
/* ---------------------------------------------------------- */
CREATE TABLE "elmNote"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "Note" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmNote_0" ON "elmNote" ("Element");
/* -------------------------------------------------------------------------------------- */
/* Plug elmRestriction                                                                    */
/*                                                                                        */
/* attributes:                                                                            */
/* I[Element]/\elmRestriction [Element*Restriction];elmRestriction [Element*Restriction]~ */
/* elmRestriction [Element*Restriction]                                                   */
/* -------------------------------------------------------------------------------------- */
CREATE TABLE "elmRestriction"
     ( "Element" VARCHAR(255) NOT NULL /* OBJECT */
     , "Restriction" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Element", "Restriction")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "elmRestriction_0" ON "elmRestriction" ("Element");
CREATE INDEX "elmRestriction_1" ON "elmRestriction" ("Restriction");
/* --------------- */
/* Plug Emailaddress */
/*                 */
/* attributes:     */
/* I[Emailaddress] */
/* --------------- */
CREATE TABLE "Emailaddress"
     ( "Emailaddress" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Emailaddress_0" ON "Emailaddress" ("Emailaddress");
/* ------------ */
/* Plug EventType */
/*              */
/* attributes:  */
/* I[EventType] */
/* ------------ */
CREATE TABLE "EventType"
     ( "EventType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------------------------------- */
/* Plug ExampleObject                     */
/*                                        */
/* attributes:                            */
/* I[ExampleObject]                       */
/* content [ExampleObject*CodeBlock]      */
/* exampleObjectName [ExampleObject*Name] */
/* syntax [ExampleObject*SyntaxBinding]   */
/* -------------------------------------- */
CREATE TABLE "ExampleObject"
     ( "ExampleObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "content" MEDIUMTEXT DEFAULT NULL /* HUGEALPHANUMERIC */
     , "exampleObjectName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "syntax" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("ExampleObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ExampleObject_0" ON "ExampleObject" ("exampleObjectName");
CREATE INDEX "ExampleObject_1" ON "ExampleObject" ("syntax");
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "externalSpecLinks_0" ON "externalSpecLinks" ("ExternalSpecificationVersion");
CREATE INDEX "externalSpecLinks_1" ON "externalSpecLinks" ("LinkObject");
/* ----------- */
/* Plug FileName */
/*             */
/* attributes: */
/* I[FileName] */
/* ----------- */
CREATE TABLE "FileName"
     ( "FileName" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "FileName_0" ON "FileName" ("FileName");
/* -------------------------------------- */
/* Plug FileObject                        */
/*                                        */
/* attributes:                            */
/* I[FileObject]                          */
/* I[XSDFile]                             */
/* displayName [FileObject*Label]         */
/* filePath [FileObject*FilePath]         */
/* originalFileName [FileObject*FileName] */
/* seqNr [FileObject*SeqNr]               */
/* -------------------------------------- */
CREATE TABLE "FileObject"
     ( "FileObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "XSDFile" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "displayName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "filePath" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "originalFileName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "seqNr" BIGINT DEFAULT NULL /* INTEGER */
     , PRIMARY KEY ("FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "FileObject_0" ON "FileObject" ("XSDFile");
CREATE INDEX "FileObject_1" ON "FileObject" ("displayName");
CREATE INDEX "FileObject_2" ON "FileObject" ("filePath");
CREATE INDEX "FileObject_3" ON "FileObject" ("originalFileName");
CREATE INDEX "FileObject_4" ON "FileObject" ("seqNr");
/* ----------- */
/* Plug FilePath */
/*             */
/* attributes: */
/* I[FilePath] */
/* ----------- */
CREATE TABLE "FilePath"
     ( "FilePath" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "FilePath_0" ON "FilePath" ("FilePath");
/* ----------- */
/* Plug Float  */
/*             */
/* attributes: */
/* I[Float]    */
/* ----------- */
CREATE TABLE "Float"
     ( "Float" FLOAT NOT NULL /* FLOAT */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ---------------- */
/* Plug FunctionTitle */
/*                  */
/* attributes:      */
/* I[FunctionTitle] */
/* ---------------- */
CREATE TABLE "FunctionTitle"
     ( "FunctionTitle" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "FunctionTitle_0" ON "FunctionTitle" ("FunctionTitle");
/* --------------------------------------------------------------------------------------------------------- */
/* Plug getMultiplicity                                                                                      */
/*                                                                                                           */
/* attributes:                                                                                               */
/* I[Multiplicity]/\getMultiplicity [Multiplicity*Multiplicity];getMultiplicity [Multiplicity*Multiplicity]~ */
/* getMultiplicity [Multiplicity*Multiplicity]                                                               */
/* --------------------------------------------------------------------------------------------------------- */
CREATE TABLE "getMultiplicity"
     ( "SrcMultiplicity" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "TgtMultiplicity" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SrcMultiplicity", "TgtMultiplicity")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "getMultiplicity_0" ON "getMultiplicity" ("SrcMultiplicity");
CREATE INDEX "getMultiplicity_1" ON "getMultiplicity" ("TgtMultiplicity");
/* -------------------------- */
/* Plug Group                 */
/*                            */
/* attributes:                */
/* I[Group]                   */
/* grpActive [Group*Group]    */
/* grpName [Group*GroupName]  */
/* grpProject [Group*Project] */
/* -------------------------- */
CREATE TABLE "Group"
     ( "Group" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "grpActive" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "grpName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "grpProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("Group")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Group_0" ON "Group" ("grpActive");
CREATE INDEX "Group_1" ON "Group" ("grpName");
CREATE INDEX "Group_2" ON "Group" ("grpProject");
/* ----------------------------------------------- */
/* Plug GroupMembership                            */
/*                                                 */
/* attributes:                                     */
/* I[GroupMembership]                              */
/* active [GroupMembership*GroupMembership]        */
/* group [GroupMembership*Group]                   */
/* member [GroupMembership*Representative]         */
/* memberFirstName [GroupMembership*Name]          */
/* memberLastName [GroupMembership*Name]           */
/* memberOrgAbbrName [GroupMembership*Name]        */
/* removeRequest [GroupMembership*GroupMembership] */
/* role [GroupMembership*FunctionTitle]            */
/* tsAdded [GroupMembership*DateTime]              */
/* tsRemoved [GroupMembership*DateTime]            */
/* ----------------------------------------------- */
CREATE TABLE "GroupMembership"
     ( "GroupMembership" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "active" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "group" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "member" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "memberFirstName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "memberLastName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "memberOrgAbbrName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "removeRequest" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "role" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "tsAdded" DATETIME DEFAULT NULL /* DATETIME */
     , "tsRemoved" DATETIME DEFAULT NULL /* DATETIME */
     , PRIMARY KEY ("GroupMembership")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "GroupMembership_0" ON "GroupMembership" ("active");
CREATE INDEX "GroupMembership_1" ON "GroupMembership" ("group");
CREATE INDEX "GroupMembership_2" ON "GroupMembership" ("member");
CREATE INDEX "GroupMembership_3" ON "GroupMembership" ("memberFirstName");
CREATE INDEX "GroupMembership_4" ON "GroupMembership" ("memberLastName");
CREATE INDEX "GroupMembership_5" ON "GroupMembership" ("memberOrgAbbrName");
CREATE INDEX "GroupMembership_6" ON "GroupMembership" ("removeRequest");
CREATE INDEX "GroupMembership_7" ON "GroupMembership" ("role");
CREATE INDEX "GroupMembership_8" ON "GroupMembership" ("tsAdded");
CREATE INDEX "GroupMembership_9" ON "GroupMembership" ("tsRemoved");
/* ------------------------------------------- */
/* Plug groupMembershipRoles                   */
/*                                             */
/* attributes:                                 */
/* I[GroupMembership]                          */
/* groupMembershipRoles [GroupMembership*Role] */
/* ------------------------------------------- */
CREATE TABLE "groupMembershipRoles"
     ( "GroupMembership" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("GroupMembership", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "groupMembershipRoles_0" ON "groupMembershipRoles" ("GroupMembership");
CREATE INDEX "groupMembershipRoles_1" ON "groupMembershipRoles" ("Role");
/* --------------------------------------------------------------------------------------------------------------------- */
/* Plug hasAnnotation                                                                                                    */
/*                                                                                                                       */
/* attributes:                                                                                                           */
/* I[ElementMapping]/\hasAnnotation [ElementMapping*MappingAnnotation];hasAnnotation [ElementMapping*MappingAnnotation]~ */
/* hasAnnotation [ElementMapping*MappingAnnotation]                                                                      */
/* --------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "hasAnnotation"
     ( "ElementMapping" VARCHAR(255) NOT NULL /* OBJECT */
     , "MappingAnnotation" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("ElementMapping", "MappingAnnotation")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "hasAnnotation_0" ON "hasAnnotation" ("ElementMapping");
CREATE INDEX "hasAnnotation_1" ON "hasAnnotation" ("MappingAnnotation");
/* -------------- */
/* Plug HugeContent */
/*                */
/* attributes:    */
/* I[HugeContent] */
/* -------------- */
CREATE TABLE "HugeContent"
     ( "HugeContent" MEDIUMTEXT NOT NULL /* HUGEALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ------------- */
/* Plug Identifier */
/*               */
/* attributes:   */
/* I[Identifier] */
/* ------------- */
CREATE TABLE "Identifier"
     ( "Identifier" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Identifier_0" ON "Identifier" ("Identifier");
/* ----------- */
/* Plug Initials */
/*             */
/* attributes: */
/* I[Initials] */
/* ----------- */
CREATE TABLE "Initials"
     ( "Initials" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Initials_0" ON "Initials" ("Initials");
/* ----------- */
/* Plug Integer */
/*             */
/* attributes: */
/* I[Integer]  */
/* ----------- */
CREATE TABLE "Integer"
     ( "Integer" BIGINT NOT NULL /* INTEGER */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Integer_0" ON "Integer" ("Integer");
/* ------------------------------------- */
/* Plug Issue                            */
/*                                       */
/* attributes:                           */
/* I[Issue]                              */
/* assignedTo [Issue*Account]            */
/* dateCreated [Issue*Date]              */
/* iid [Issue*IssueIID_AI]               */
/* isOpen [Issue*Issue]                  */
/* isProcessedByExecEngine [Issue*Issue] */
/* newCrp [Issue*Post]                   */
/* project [Issue*Project]               */
/* request [Issue*Request]               */
/* solution [Issue*Solution]             */
/* submitter [Issue*Account]             */
/* title [Issue*Title]                   */
/* ------------------------------------- */
CREATE TABLE "Issue"
     ( "Issue" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "assignedTo" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dateCreated" DATE DEFAULT NULL /* DATE */
     , "iid" BIGINT DEFAULT NULL /* INTEGER */
     , "isOpen" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isProcessedByExecEngine" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "newCrp" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "request" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "solution" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "submitter" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "title" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Issue")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Issue_0" ON "Issue" ("assignedTo");
CREATE INDEX "Issue_1" ON "Issue" ("dateCreated");
CREATE INDEX "Issue_2" ON "Issue" ("iid");
CREATE INDEX "Issue_3" ON "Issue" ("isOpen");
CREATE INDEX "Issue_4" ON "Issue" ("isProcessedByExecEngine");
CREATE INDEX "Issue_5" ON "Issue" ("project");
CREATE INDEX "Issue_6" ON "Issue" ("submitter");
CREATE INDEX "Issue_7" ON "Issue" ("title");
/* ------------------------------------------------------------------ */
/* Plug issueAbout                                                    */
/*                                                                    */
/* attributes:                                                        */
/* I[Issue]/\issueAbout [Issue*Artefact];issueAbout [Issue*Artefact]~ */
/* issueAbout [Issue*Artefact]                                        */
/* ------------------------------------------------------------------ */
CREATE TABLE "issueAbout"
     ( "Issue" VARCHAR(255) NOT NULL /* OBJECT */
     , "Artefact" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Issue", "Artefact")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "issueAbout_0" ON "issueAbout" ("Issue");
CREATE INDEX "issueAbout_1" ON "issueAbout" ("Artefact");
/* -------------------------------------------------------------------------------- */
/* Plug issueAttachment                                                             */
/*                                                                                  */
/* attributes:                                                                      */
/* I[Issue]/\issueAttachment [Issue*FileObject];issueAttachment [Issue*FileObject]~ */
/* issueAttachment [Issue*FileObject]                                               */
/* -------------------------------------------------------------------------------- */
CREATE TABLE "issueAttachment"
     ( "Issue" VARCHAR(255) NOT NULL /* OBJECT */
     , "FileObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Issue", "FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "issueAttachment_0" ON "issueAttachment" ("Issue");
CREATE INDEX "issueAttachment_1" ON "issueAttachment" ("FileObject");
/* -------------- */
/* Plug IssueIID_AI */
/*                */
/* attributes:    */
/* I[IssueIID_AI] */
/* -------------- */
CREATE TABLE "IssueIID_AI"
     ( "IssueIID_AI" BIGINT NOT NULL /* INTEGER */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "IssueIID_AI_0" ON "IssueIID_AI" ("IssueIID_AI");
/* ------------------------------------------------------------------------ */
/* Plug issueLabel                                                          */
/*                                                                          */
/* attributes:                                                              */
/* I[Issue]/\issueLabel [Issue*LabelObject];issueLabel [Issue*LabelObject]~ */
/* issueLabel [Issue*LabelObject]                                           */
/* ------------------------------------------------------------------------ */
CREATE TABLE "issueLabel"
     ( "Issue" VARCHAR(255) NOT NULL /* OBJECT */
     , "LabelObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Issue", "LabelObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "issueLabel_0" ON "issueLabel" ("Issue");
CREATE INDEX "issueLabel_1" ON "issueLabel" ("LabelObject");
/* -------------------------------------------------------------------------------------- */
/* Plug issueSupportedBy                                                                  */
/*                                                                                        */
/* attributes:                                                                            */
/* I[Issue]/\issueSupportedBy [Issue*Organization];issueSupportedBy [Issue*Organization]~ */
/* issueSupportedBy [Issue*Organization]                                                  */
/* -------------------------------------------------------------------------------------- */
CREATE TABLE "issueSupportedBy"
     ( "Issue" VARCHAR(255) NOT NULL /* OBJECT */
     , "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Issue", "Organization")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "issueSupportedBy_0" ON "issueSupportedBy" ("Issue");
CREATE INDEX "issueSupportedBy_1" ON "issueSupportedBy" ("Organization");
/* ----------- */
/* Plug Label  */
/*             */
/* attributes: */
/* I[Label]    */
/* ----------- */
CREATE TABLE "Label"
     ( "Label" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Label_0" ON "Label" ("Label");
/* ------------------------------------- */
/* Plug LabelObject                      */
/*                                       */
/* attributes:                           */
/* I[LabelObject]                        */
/* color [LabelObject*Color]             */
/* description [LabelObject*Description] */
/* label [LabelObject*Label]             */
/* project [LabelObject*Project]         */
/* ------------------------------------- */
CREATE TABLE "LabelObject"
     ( "LabelObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "color" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "description" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("LabelObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "LabelObject_0" ON "LabelObject" ("color");
CREATE INDEX "LabelObject_1" ON "LabelObject" ("label");
CREATE INDEX "LabelObject_2" ON "LabelObject" ("project");
/* ----------- */
/* Plug Language */
/*             */
/* attributes: */
/* I[Language] */
/* ----------- */
CREATE TABLE "Language"
     ( "Language" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("Language")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ---------------------------------- */
/* Plug LinkObject                    */
/*                                    */
/* attributes:                        */
/* I[LinkObject]                      */
/* linkIconFile [LinkObject*FilePath] */
/* linkLabel [LinkObject*Label]       */
/* linkURL [LinkObject*URL]           */
/* ---------------------------------- */
CREATE TABLE "LinkObject"
     ( "LinkObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "linkIconFile" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "linkLabel" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "linkURL" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("LinkObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "LinkObject_0" ON "LinkObject" ("linkIconFile");
CREATE INDEX "LinkObject_1" ON "LinkObject" ("linkLabel");
/* ----------- */
/* Plug Location */
/*             */
/* attributes: */
/* I[Location] */
/* ----------- */
CREATE TABLE "Location"
     ( "Location" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Location_0" ON "Location" ("Location");
/* ------------------------------------------- */
/* Plug MappingAnnotation                      */
/*                                             */
/* attributes:                                 */
/* I[MappingAnnotation]                        */
/* description [MappingAnnotation*Description] */
/* ------------------------------------------- */
CREATE TABLE "MappingAnnotation"
     ( "MappingAnnotation" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "description" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("MappingAnnotation")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ------------------------------------ */
/* Plug Meeting                         */
/*                                      */
/* attributes:                          */
/* I[Meeting]                           */
/* addAllGroupMembers [Meeting*Meeting] */
/* meetingDate [Meeting*Date]           */
/* meetingGrp [Meeting*Group]           */
/* meetingLocation [Meeting*Location]   */
/* meetingSeqNr [Meeting*SeqNr]         */
/* ------------------------------------ */
CREATE TABLE "Meeting"
     ( "Meeting" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "addAllGroupMembers" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "meetingDate" DATE DEFAULT NULL /* DATE */
     , "meetingGrp" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "meetingLocation" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "meetingSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , PRIMARY KEY ("Meeting")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Meeting_0" ON "Meeting" ("addAllGroupMembers");
CREATE INDEX "Meeting_1" ON "Meeting" ("meetingDate");
CREATE INDEX "Meeting_2" ON "Meeting" ("meetingGrp");
CREATE INDEX "Meeting_3" ON "Meeting" ("meetingLocation");
CREATE INDEX "Meeting_4" ON "Meeting" ("meetingSeqNr");
/* ---------------------------------------------------------------------------------- */
/* Plug meetingAgenda                                                                 */
/*                                                                                    */
/* attributes:                                                                        */
/* I[Meeting]/\meetingAgenda [Meeting*FileObject];meetingAgenda [Meeting*FileObject]~ */
/* meetingAgenda [Meeting*FileObject]                                                 */
/* ---------------------------------------------------------------------------------- */
CREATE TABLE "meetingAgenda"
     ( "Meeting" VARCHAR(255) NOT NULL /* OBJECT */
     , "FileObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Meeting", "FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "meetingAgenda_0" ON "meetingAgenda" ("Meeting");
CREATE INDEX "meetingAgenda_1" ON "meetingAgenda" ("FileObject");
/* ---------------------------------------------------------------------- */
/* Plug meetingIssue                                                      */
/*                                                                        */
/* attributes:                                                            */
/* I[Meeting]/\meetingIssue [Meeting*Issue];meetingIssue [Meeting*Issue]~ */
/* meetingIssue [Meeting*Issue]                                           */
/* ---------------------------------------------------------------------- */
CREATE TABLE "meetingIssue"
     ( "Meeting" VARCHAR(255) NOT NULL /* OBJECT */
     , "Issue" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Meeting", "Issue")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "meetingIssue_0" ON "meetingIssue" ("Meeting");
CREATE INDEX "meetingIssue_1" ON "meetingIssue" ("Issue");
/* -------------------------------------- */
/* Plug MeetingMember                     */
/*                                        */
/* attributes:                            */
/* I[MeetingMember]                       */
/* meeting [MeetingMember*Meeting]        */
/* member [MeetingMember*Representative]  */
/* memberFirstName [MeetingMember*Name]   */
/* memberLastName [MeetingMember*Name]    */
/* memberOrgAbbrName [MeetingMember*Name] */
/* present [MeetingMember*MeetingMember]  */
/* -------------------------------------- */
CREATE TABLE "MeetingMember"
     ( "MeetingMember" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "meeting" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "member" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "memberFirstName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "memberLastName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "memberOrgAbbrName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "present" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("MeetingMember")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MeetingMember_0" ON "MeetingMember" ("meeting");
CREATE INDEX "MeetingMember_1" ON "MeetingMember" ("member");
CREATE INDEX "MeetingMember_2" ON "MeetingMember" ("memberFirstName");
CREATE INDEX "MeetingMember_3" ON "MeetingMember" ("memberLastName");
CREATE INDEX "MeetingMember_4" ON "MeetingMember" ("memberOrgAbbrName");
CREATE INDEX "MeetingMember_5" ON "MeetingMember" ("present");
/* ------------------------------------------------------------------------------------ */
/* Plug meetingMinutes                                                                  */
/*                                                                                      */
/* attributes:                                                                          */
/* I[Meeting]/\meetingMinutes [Meeting*FileObject];meetingMinutes [Meeting*FileObject]~ */
/* meetingMinutes [Meeting*FileObject]                                                  */
/* ------------------------------------------------------------------------------------ */
CREATE TABLE "meetingMinutes"
     ( "Meeting" VARCHAR(255) NOT NULL /* OBJECT */
     , "FileObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Meeting", "FileObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "meetingMinutes_0" ON "meetingMinutes" ("Meeting");
CREATE INDEX "meetingMinutes_1" ON "meetingMinutes" ("FileObject");
/* --------------------------------------------- */
/* Plug MessageMapping                           */
/*                                               */
/* attributes:                                   */
/* I[MessageMapping]                             */
/* description [MessageMapping*Description]      */
/* mappingFor [MessageMapping*Message]           */
/* targetMessageLink [MessageMapping*LinkObject] */
/* targetMessageLocal [MessageMapping*Message]   */
/* --------------------------------------------- */
CREATE TABLE "MessageMapping"
     ( "MessageMapping" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "description" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "mappingFor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "targetMessageLink" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "targetMessageLocal" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("MessageMapping")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MessageMapping_0" ON "MessageMapping" ("mappingFor");
CREATE INDEX "MessageMapping_1" ON "MessageMapping" ("targetMessageLink");
CREATE INDEX "MessageMapping_2" ON "MessageMapping" ("targetMessageLocal");
/* ------------------------------------- */
/* Plug Metadata                         */
/*                                       */
/* attributes:                           */
/* I[Metadata]                           */
/* artefactMetadata [Artefact*Metadata]~ */
/* key [Metadata*MetaKey]                */
/* type [Metadata*MetadataType]          */
/* value [Metadata*MetaValue]            */
/* ------------------------------------- */
CREATE TABLE "Metadata"
     ( "Metadata" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "artefactMetadata" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "key" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "type" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "value" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("Metadata")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Metadata_0" ON "Metadata" ("artefactMetadata");
CREATE INDEX "Metadata_1" ON "Metadata" ("key");
CREATE INDEX "Metadata_2" ON "Metadata" ("type");
/* -------------------------------------- */
/* Plug MetadataType                      */
/*                                        */
/* attributes:                            */
/* I[MetadataType]                        */
/* description [MetadataType*Description] */
/* key [MetadataType*MetaKey]             */
/* label [MetadataType*Label]             */
/* project [MetadataType*Project]         */
/* seqNr [MetadataType*SeqNr]             */
/* -------------------------------------- */
CREATE TABLE "MetadataType"
     ( "MetadataType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "description" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "key" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "seqNr" BIGINT DEFAULT NULL /* INTEGER */
     , PRIMARY KEY ("MetadataType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MetadataType_0" ON "MetadataType" ("key");
CREATE INDEX "MetadataType_1" ON "MetadataType" ("label");
CREATE INDEX "MetadataType_2" ON "MetadataType" ("project");
CREATE INDEX "MetadataType_3" ON "MetadataType" ("seqNr");
/* ----------- */
/* Plug MetaKey */
/*             */
/* attributes: */
/* I[MetaKey]  */
/* ----------- */
CREATE TABLE "MetaKey"
     ( "MetaKey" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MetaKey_0" ON "MetaKey" ("MetaKey");
/* ------------ */
/* Plug MetaValue */
/*              */
/* attributes:  */
/* I[MetaValue] */
/* ------------ */
CREATE TABLE "MetaValue"
     ( "MetaValue" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------- */
/* Plug Multiplicity */
/*                 */
/* attributes:     */
/* I[Multiplicity] */
/* --------------- */
CREATE TABLE "Multiplicity"
     ( "Multiplicity" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Multiplicity_0" ON "Multiplicity" ("Multiplicity");
/* -------------- */
/* Plug Name      */
/*                */
/* attributes:    */
/* I[Name]        */
/* I[ProjectName] */
/* I[OrgAbbrName] */
/* I[OrgFullName] */
/* I[FirstName]   */
/* I[LastName]    */
/* I[CLName]      */
/* I[GroupName]   */
/* -------------- */
CREATE TABLE "Name"
     ( "Name" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ProjectName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "OrgAbbrName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "OrgFullName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "FirstName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "LastName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "CLName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "GroupName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Name_0" ON "Name" ("Name");
CREATE INDEX "Name_1" ON "Name" ("ProjectName");
CREATE INDEX "Name_2" ON "Name" ("OrgAbbrName");
CREATE INDEX "Name_3" ON "Name" ("OrgFullName");
CREATE INDEX "Name_4" ON "Name" ("FirstName");
CREATE INDEX "Name_5" ON "Name" ("LastName");
CREATE INDEX "Name_6" ON "Name" ("CLName");
CREATE INDEX "Name_7" ON "Name" ("GroupName");
/* ----------------------------- */
/* Plug Namespace                */
/*                               */
/* attributes:                   */
/* I[Namespace]                  */
/* I[MessageNS]                  */
/* nsAbbr [Namespace*NsAbbr]     */
/* nsMessage [MessageNS*Message] */
/* nsURI [Namespace*URI]         */
/* ----------------------------- */
CREATE TABLE "Namespace"
     ( "Namespace" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "MessageNS" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "nsAbbr" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "nsMessage" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "nsURI" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Namespace")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Namespace_0" ON "Namespace" ("MessageNS");
CREATE INDEX "Namespace_1" ON "Namespace" ("nsAbbr");
CREATE INDEX "Namespace_2" ON "Namespace" ("nsMessage");
CREATE INDEX "Namespace_3" ON "Namespace" ("nsURI");
/* ----------- */
/* Plug Note   */
/*             */
/* attributes: */
/* I[Note]     */
/* ----------- */
CREATE TABLE "Note"
     ( "Note" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------------------------------------------------------------------------------------------------------------------------- */
/* Plug notifConfigEventTypes                                                                                                        */
/*                                                                                                                                   */
/* attributes:                                                                                                                       */
/* I[NotificationConfig]/\notifConfigEventTypes [NotificationConfig*EventType];notifConfigEventTypes [NotificationConfig*EventType]~ */
/* notifConfigEventTypes [NotificationConfig*EventType]                                                                              */
/* --------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "notifConfigEventTypes"
     ( "NotificationConfig" VARCHAR(255) NOT NULL /* OBJECT */
     , "EventType" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationConfig", "EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "notifConfigEventTypes_0" ON "notifConfigEventTypes" ("NotificationConfig");
CREATE INDEX "notifConfigEventTypes_1" ON "notifConfigEventTypes" ("EventType");
/* --------------------------------------------------------- */
/* Plug NotificationChannel                                  */
/*                                                           */
/* attributes:                                               */
/* I[NotificationChannel]                                    */
/* channelForAccount [NotificationChannel*Account]           */
/* channelType [NotificationChannel*NotificationChannelType] */
/* email [NotificationChannel*Emailaddress]                  */
/* --------------------------------------------------------- */
CREATE TABLE "NotificationChannel"
     ( "NotificationChannel" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "channelForAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "channelType" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "email" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("NotificationChannel")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "NotificationChannel_0" ON "NotificationChannel" ("channelForAccount");
CREATE INDEX "NotificationChannel_1" ON "NotificationChannel" ("channelType");
CREATE INDEX "NotificationChannel_2" ON "NotificationChannel" ("email");
/* -------------------------- */
/* Plug NotificationChannelType */
/*                            */
/* attributes:                */
/* I[NotificationChannelType] */
/* -------------------------- */
CREATE TABLE "NotificationChannelType"
     ( "NotificationChannelType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationChannelType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------------------------------------------- */
/* Plug NotificationConfig                            */
/*                                                    */
/* attributes:                                        */
/* I[NotificationConfig]                              */
/* channel [NotificationConfig*NotificationChannel]   */
/* digest [NotificationConfig*DigestType]             */
/* forAccount [NotificationConfig*Account]            */
/* forProject [NotificationConfig*Project]            */
/* level [NotificationConfig*NotificationLevelPreset] */
/* -------------------------------------------------- */
CREATE TABLE "NotificationConfig"
     ( "NotificationConfig" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "channel" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "digest" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "forAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "forProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "level" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationConfig")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "NotificationConfig_0" ON "NotificationConfig" ("channel");
CREATE INDEX "NotificationConfig_1" ON "NotificationConfig" ("digest");
CREATE INDEX "NotificationConfig_2" ON "NotificationConfig" ("forAccount");
CREATE INDEX "NotificationConfig_3" ON "NotificationConfig" ("forProject");
CREATE INDEX "NotificationConfig_4" ON "NotificationConfig" ("level");
/* -------------------------- */
/* Plug NotificationLevelPreset */
/*                            */
/* attributes:                */
/* I[NotificationLevelPreset] */
/* -------------------------- */
CREATE TABLE "NotificationLevelPreset"
     ( "NotificationLevelPreset" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationLevelPreset")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ---------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug notifLevelEventTypes                                                                                                                      */
/*                                                                                                                                                */
/* attributes:                                                                                                                                    */
/* I[NotificationLevelPreset]/\notifLevelEventTypes [NotificationLevelPreset*EventType];notifLevelEventTypes [NotificationLevelPreset*EventType]~ */
/* notifLevelEventTypes [NotificationLevelPreset*EventType]                                                                                       */
/* ---------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "notifLevelEventTypes"
     ( "NotificationLevelPreset" VARCHAR(255) NOT NULL /* OBJECT */
     , "EventType" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("NotificationLevelPreset", "EventType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "notifLevelEventTypes_0" ON "notifLevelEventTypes" ("NotificationLevelPreset");
CREATE INDEX "notifLevelEventTypes_1" ON "notifLevelEventTypes" ("EventType");
/* ----------- */
/* Plug NsAbbr */
/*             */
/* attributes: */
/* I[NsAbbr]   */
/* ----------- */
CREATE TABLE "NsAbbr"
     ( "NsAbbr" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "NsAbbr_0" ON "NsAbbr" ("NsAbbr");
/* ----------- */
/* Plug ONE    */
/*             */
/* attributes: */
/* I[ONE]      */
/* ----------- */
CREATE TABLE "ONE"
     ( "ONE" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("ONE")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------------------------------------------------------------------------- */
/* Plug orgDomain                                                                    */
/*                                                                                   */
/* attributes:                                                                       */
/* I[Organization]/\orgDomain [Organization*Domain];orgDomain [Organization*Domain]~ */
/* orgDomain [Organization*Domain]                                                   */
/* --------------------------------------------------------------------------------- */
CREATE TABLE "orgDomain"
     ( "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , "Domain" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Organization", "Domain")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "orgDomain_0" ON "orgDomain" ("Organization");
CREATE INDEX "orgDomain_1" ON "orgDomain" ("Domain");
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
CREATE INDEX "orgExternalIdentifier_0" ON "orgExternalIdentifier" ("Organization");
CREATE INDEX "orgExternalIdentifier_1" ON "orgExternalIdentifier" ("Identifier");
/* ------------------------------------------------------------------------- */
/* Plug orgRole                                                              */
/*                                                                           */
/* attributes:                                                               */
/* I[Organization]/\orgRole [Organization*Role];orgRole [Organization*Role]~ */
/* orgRole [Organization*Role]                                               */
/* ------------------------------------------------------------------------- */
CREATE TABLE "orgRole"
     ( "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Organization", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "orgRole_0" ON "orgRole" ("Organization");
CREATE INDEX "orgRole_1" ON "orgRole" ("Role");
/* -------------------------------------- */
/* Plug Party                             */
/*                                        */
/* attributes:                            */
/* I[Party]                               */
/* I[Organization]                        */
/* orgAbbrName [Organization*OrgAbbrName] */
/* orgFullName [Organization*OrgFullName] */
/* -------------------------------------- */
CREATE TABLE "Party"
     ( "Party" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "Organization" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "orgAbbrName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "orgFullName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Party")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Party_0" ON "Party" ("Organization");
CREATE INDEX "Party_1" ON "Party" ("orgAbbrName");
CREATE INDEX "Party_2" ON "Party" ("orgFullName");
/* ----------- */
/* Plug Password */
/*             */
/* attributes: */
/* I[Password] */
/* ----------- */
CREATE TABLE "Password"
     ( "Password" VARCHAR(255) NOT NULL /* PASSWORD */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------- */
/* Plug Path   */
/*             */
/* attributes: */
/* I[Path]     */
/* I[XMLPath]  */
/* ----------- */
CREATE TABLE "Path"
     ( "Path" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "XMLPath" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------------------------------------- */
/* Plug Person                                   */
/*                                               */
/* attributes:                                   */
/* I[Person]                                     */
/* I[Representative]                             */
/* active [Representative*Representative]        */
/* personEmailaddress [Person*Emailaddress]      */
/* personFirstName [Person*FirstName]            */
/* personInitials [Person*Initials]              */
/* personLastName [Person*LastName]              */
/* removeRequest [Representative*Representative] */
/* repAccount [Representative*Account]           */
/* repOrg [Representative*Organization]          */
/* repRole [Representative*FunctionTitle]        */
/* tsAdded [Representative*DateTime]             */
/* tsRemoved [Representative*DateTime]           */
/* --------------------------------------------- */
CREATE TABLE "Person"
     ( "Person" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "Representative" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "active" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "personEmailaddress" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "personFirstName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "personInitials" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "personLastName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "removeRequest" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "repAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "repOrg" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "repRole" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "tsAdded" DATETIME DEFAULT NULL /* DATETIME */
     , "tsRemoved" DATETIME DEFAULT NULL /* DATETIME */
     , PRIMARY KEY ("Person")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Person_0" ON "Person" ("Representative");
CREATE INDEX "Person_1" ON "Person" ("active");
CREATE INDEX "Person_2" ON "Person" ("personEmailaddress");
CREATE INDEX "Person_3" ON "Person" ("personFirstName");
CREATE INDEX "Person_4" ON "Person" ("personInitials");
CREATE INDEX "Person_5" ON "Person" ("personLastName");
CREATE INDEX "Person_6" ON "Person" ("removeRequest");
CREATE INDEX "Person_7" ON "Person" ("repAccount");
CREATE INDEX "Person_8" ON "Person" ("repOrg");
CREATE INDEX "Person_9" ON "Person" ("repRole");
CREATE INDEX "Person_10" ON "Person" ("tsAdded");
CREATE INDEX "Person_11" ON "Person" ("tsRemoved");
/* ----------------------------------------------------------------------------------------- */
/* Plug personPhoneNumber                                                                    */
/*                                                                                           */
/* attributes:                                                                               */
/* I[Person]/\personPhoneNumber [Person*PhoneNumber];personPhoneNumber [Person*PhoneNumber]~ */
/* personPhoneNumber [Person*PhoneNumber]                                                    */
/* ----------------------------------------------------------------------------------------- */
CREATE TABLE "personPhoneNumber"
     ( "Person" VARCHAR(255) NOT NULL /* OBJECT */
     , "PhoneNumber" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Person", "PhoneNumber")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "personPhoneNumber_0" ON "personPhoneNumber" ("Person");
CREATE INDEX "personPhoneNumber_1" ON "personPhoneNumber" ("PhoneNumber");
/* --------------------------------------------------------------------------------- */
/* Plug pf_ifcRoles                                                                  */
/*                                                                                   */
/* attributes:                                                                       */
/* I[PF_Interface]/\pf_ifcRoles [PF_Interface*Role];pf_ifcRoles [PF_Interface*Role]~ */
/* pf_ifcRoles [PF_Interface*Role]                                                   */
/* --------------------------------------------------------------------------------- */
CREATE TABLE "pf_ifcRoles"
     ( "PF_Interface" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("PF_Interface", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "pf_ifcRoles_0" ON "pf_ifcRoles" ("PF_Interface");
CREATE INDEX "pf_ifcRoles_1" ON "pf_ifcRoles" ("Role");
/* ------------------------------------ */
/* Plug PF_Interface                    */
/*                                      */
/* attributes:                          */
/* I[PF_Interface]                      */
/* isAPI [PF_Interface*PF_Interface]    */
/* isPublic [PF_Interface*PF_Interface] */
/* label [PF_Interface*PF_Label]        */
/* ------------------------------------ */
CREATE TABLE "PF_Interface"
     ( "PF_Interface" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "isAPI" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isPublic" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("PF_Interface")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "PF_Interface_0" ON "PF_Interface" ("isAPI");
CREATE INDEX "PF_Interface_1" ON "PF_Interface" ("isPublic");
CREATE INDEX "PF_Interface_2" ON "PF_Interface" ("label");
/* ----------- */
/* Plug PF_Label */
/*             */
/* attributes: */
/* I[PF_Label] */
/* ----------- */
CREATE TABLE "PF_Label"
     ( "PF_Label" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "PF_Label_0" ON "PF_Label" ("PF_Label");
/* ----------------------------------------------------------------------------------------------- */
/* Plug pf_navItemRoles                                                                            */
/*                                                                                                 */
/* attributes:                                                                                     */
/* I[PF_NavMenuItem]/\pf_navItemRoles [PF_NavMenuItem*Role];pf_navItemRoles [PF_NavMenuItem*Role]~ */
/* pf_navItemRoles [PF_NavMenuItem*Role]                                                           */
/* ----------------------------------------------------------------------------------------------- */
CREATE TABLE "pf_navItemRoles"
     ( "PF_NavMenuItem" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("PF_NavMenuItem", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "pf_navItemRoles_0" ON "pf_navItemRoles" ("PF_NavMenuItem");
CREATE INDEX "pf_navItemRoles_1" ON "pf_navItemRoles" ("Role");
/* ------------------------------------------- */
/* Plug PF_NavMenuItem                         */
/*                                             */
/* attributes:                                 */
/* I[PF_NavMenuItem]                           */
/* I[PF_NavMenu]                               */
/* ifc [PF_NavMenuItem*PF_Interface]           */
/* isPartOf [PF_NavMenuItem*PF_NavMenu]        */
/* isSubItemOf [PF_NavMenuItem*PF_NavMenuItem] */
/* isVisible [PF_NavMenuItem*PF_NavMenuItem]   */
/* label [PF_NavMenuItem*PF_Label]             */
/* seqNr [PF_NavMenuItem*PF_SeqNr]             */
/* url [PF_NavMenuItem*PF_URL]                 */
/* ------------------------------------------- */
CREATE TABLE "PF_NavMenuItem"
     ( "PF_NavMenuItem" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "PF_NavMenu" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "ifc" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isPartOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isSubItemOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isVisible" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "seqNr" BIGINT DEFAULT NULL /* INTEGER */
     , "url" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("PF_NavMenuItem")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "PF_NavMenuItem_0" ON "PF_NavMenuItem" ("PF_NavMenu");
CREATE INDEX "PF_NavMenuItem_1" ON "PF_NavMenuItem" ("ifc");
CREATE INDEX "PF_NavMenuItem_2" ON "PF_NavMenuItem" ("isPartOf");
CREATE INDEX "PF_NavMenuItem_3" ON "PF_NavMenuItem" ("isSubItemOf");
CREATE INDEX "PF_NavMenuItem_4" ON "PF_NavMenuItem" ("isVisible");
CREATE INDEX "PF_NavMenuItem_5" ON "PF_NavMenuItem" ("label");
CREATE INDEX "PF_NavMenuItem_6" ON "PF_NavMenuItem" ("seqNr");
/* ----------- */
/* Plug PF_SeqNr */
/*             */
/* attributes: */
/* I[PF_SeqNr] */
/* ----------- */
CREATE TABLE "PF_SeqNr"
     ( "PF_SeqNr" BIGINT NOT NULL /* INTEGER */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "PF_SeqNr_0" ON "PF_SeqNr" ("PF_SeqNr");
/* ----------- */
/* Plug PF_URL */
/*             */
/* attributes: */
/* I[PF_URL]   */
/* ----------- */
CREATE TABLE "PF_URL"
     ( "PF_URL" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------- */
/* Plug PhoneNumber */
/*                */
/* attributes:    */
/* I[PhoneNumber] */
/* -------------- */
CREATE TABLE "PhoneNumber"
     ( "PhoneNumber" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "PhoneNumber_0" ON "PhoneNumber" ("PhoneNumber");
/* ----------- */
/* Plug Post   */
/*             */
/* attributes: */
/* I[Post]     */
/* ----------- */
CREATE TABLE "Post"
     ( "Post" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* --------------------------------- */
/* Plug Project                      */
/*                                   */
/* attributes:                       */
/* I[Project]                        */
/* projectAccount [Project*Account]  */
/* projectGroup [Project*Group]      */
/* projectIsPublic [Project*Project] */
/* projectName [Project*ProjectName] */
/* projectSeqNr [Project*SeqNr]      */
/* --------------------------------- */
CREATE TABLE "Project"
     ( "Project" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "projectAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "projectGroup" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "projectIsPublic" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "projectName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "projectSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , PRIMARY KEY ("Project")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Project_0" ON "Project" ("projectAccount");
CREATE INDEX "Project_1" ON "Project" ("projectGroup");
CREATE INDEX "Project_2" ON "Project" ("projectIsPublic");
CREATE INDEX "Project_3" ON "Project" ("projectName");
CREATE INDEX "Project_4" ON "Project" ("projectSeqNr");
/* --------------------------------------- */
/* Plug ProjectMembership                  */
/*                                         */
/* attributes:                             */
/* I[ProjectMembership]                    */
/* account [ProjectMembership*Account]     */
/* expirationDate [ProjectMembership*Date] */
/* project [ProjectMembership*Project]     */
/* role [ProjectMembership*Role]           */
/* tsAdded [ProjectMembership*DateTime]    */
/* --------------------------------------- */
CREATE TABLE "ProjectMembership"
     ( "ProjectMembership" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "account" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "expirationDate" DATE DEFAULT NULL /* DATE */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "role" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tsAdded" DATETIME DEFAULT NULL /* DATETIME */
     , PRIMARY KEY ("ProjectMembership")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ProjectMembership_0" ON "ProjectMembership" ("account");
CREATE INDEX "ProjectMembership_1" ON "ProjectMembership" ("expirationDate");
CREATE INDEX "ProjectMembership_2" ON "ProjectMembership" ("project");
CREATE INDEX "ProjectMembership_3" ON "ProjectMembership" ("role");
CREATE INDEX "ProjectMembership_4" ON "ProjectMembership" ("tsAdded");
/* ----------- */
/* Plug Regex  */
/*             */
/* attributes: */
/* I[Regex]    */
/* ----------- */
CREATE TABLE "Regex"
     ( "Regex" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "relatedSpecVersion_0" ON "relatedSpecVersion" ("SrcSpecVersion");
CREATE INDEX "relatedSpecVersion_1" ON "relatedSpecVersion" ("TgtSpecVersion");
/* ----------- */
/* Plug Request */
/*             */
/* attributes: */
/* I[Request]  */
/* ----------- */
CREATE TABLE "Request"
     ( "Request" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------- */
/* Plug Restriction */
/*                */
/* attributes:    */
/* I[Restriction] */
/* -------------- */
CREATE TABLE "Restriction"
     ( "Restriction" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Restriction_0" ON "Restriction" ("Restriction");
/* --------------------- */
/* Plug Role             */
/*                       */
/* attributes:           */
/* I[Role]               */
/* label [Role*PF_Label] */
/* --------------------- */
CREATE TABLE "Role"
     ( "Role" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "label" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Role_0" ON "Role" ("label");
/* -------------------------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug schemaFromJsonSchemaSpecVersion                                                                                                                           */
/*                                                                                                                                                                */
/* attributes:                                                                                                                                                    */
/* I[SyntaxBinding]/\schemaFromJsonSchemaSpecVersion [SyntaxBinding*JsonSchemaSpecVersion];schemaFromJsonSchemaSpecVersion [SyntaxBinding*JsonSchemaSpecVersion]~ */
/* schemaFromJsonSchemaSpecVersion [SyntaxBinding*JsonSchemaSpecVersion]                                                                                          */
/* -------------------------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "schemaFromJsonSchemaSpecVersion"
     ( "SyntaxBinding" VARCHAR(255) NOT NULL /* OBJECT */
     , "JsonSchemaSpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxBinding", "JsonSchemaSpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "schemaFromJsonSchemaSpecVersion_0" ON "schemaFromJsonSchemaSpecVersion" ("SyntaxBinding");
CREATE INDEX "schemaFromJsonSchemaSpecVersion_1" ON "schemaFromJsonSchemaSpecVersion" ("JsonSchemaSpecVersion");
/* ---------------------------------------- */
/* Plug SchematronAssert                    */
/*                                          */
/* attributes:                              */
/* I[SchematronAssert]                      */
/* saMessage [SchematronAssert*Description] */
/* saRule [SchematronAssert*SchematronRule] */
/* saTest [SchematronAssert*XSLTPattern]    */
/* ---------------------------------------- */
CREATE TABLE "SchematronAssert"
     ( "SchematronAssert" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "saMessage" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "saRule" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "saTest" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("SchematronAssert")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SchematronAssert_0" ON "SchematronAssert" ("saRule");
/* ----------------------------------------------------- */
/* Plug SchematronObject                                 */
/*                                                       */
/* attributes:                                           */
/* I[SchematronObject]                                   */
/* content [SchematronObject*CodeBlock]                  */
/* fileRef [SchematronObject*FileObject]                 */
/* name [SchematronObject*Name]                          */
/* selectedByDefault [SchematronObject*SchematronObject] */
/* ----------------------------------------------------- */
CREATE TABLE "SchematronObject"
     ( "SchematronObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "content" MEDIUMTEXT DEFAULT NULL /* HUGEALPHANUMERIC */
     , "fileRef" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "selectedByDefault" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("SchematronObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SchematronObject_0" ON "SchematronObject" ("fileRef");
CREATE INDEX "SchematronObject_1" ON "SchematronObject" ("name");
CREATE INDEX "SchematronObject_2" ON "SchematronObject" ("selectedByDefault");
/* ---------------------------------- */
/* Plug SchematronRule                */
/*                                    */
/* attributes:                        */
/* I[SchematronRule]                  */
/* srBR [SchematronRule*BusinessRule] */
/* srContext [SchematronRule*XMLPath] */
/* ---------------------------------- */
CREATE TABLE "SchematronRule"
     ( "SchematronRule" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "srBR" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "srContext" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , PRIMARY KEY ("SchematronRule")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SchematronRule_0" ON "SchematronRule" ("srBR");
/* ----------- */
/* Plug SeqNr  */
/*             */
/* attributes: */
/* I[SeqNr]    */
/* ----------- */
CREATE TABLE "SeqNr"
     ( "SeqNr" BIGINT NOT NULL /* INTEGER */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SeqNr_0" ON "SeqNr" ("SeqNr");
/* ---------------------------------------- */
/* Plug SESSION                             */
/*                                          */
/* attributes:                              */
/* I[SESSION]                               */
/* firstSessionAccount [SESSION*Account]    */
/* lastAccess [SESSION*DateTime]            */
/* loginPassword [SESSION*Password]         */
/* loginUserid [SESSION*UserID]             */
/* logoutRequest [SESSION*SESSION]          */
/* sessionAccount [SESSION*Account]         */
/* sessionLoginTimestamp [SESSION*DateTime] */
/* sessionUserid [SESSION*UserID]           */
/* ---------------------------------------- */
CREATE TABLE "SESSION"
     ( "SESSION" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "firstSessionAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "lastAccess" DATETIME DEFAULT NULL /* DATETIME */
     , "loginPassword" VARCHAR(255) DEFAULT NULL /* PASSWORD */
     , "loginUserid" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "logoutRequest" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "sessionAccount" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "sessionLoginTimestamp" DATETIME DEFAULT NULL /* DATETIME */
     , "sessionUserid" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SESSION")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SESSION_0" ON "SESSION" ("firstSessionAccount");
CREATE INDEX "SESSION_1" ON "SESSION" ("lastAccess");
CREATE INDEX "SESSION_2" ON "SESSION" ("loginUserid");
CREATE INDEX "SESSION_3" ON "SESSION" ("logoutRequest");
CREATE INDEX "SESSION_4" ON "SESSION" ("sessionAccount");
CREATE INDEX "SESSION_5" ON "SESSION" ("sessionLoginTimestamp");
CREATE INDEX "SESSION_6" ON "SESSION" ("sessionUserid");
/* -------------------------------------------------------------------------------- */
/* Plug sessionActiveRoles                                                          */
/*                                                                                  */
/* attributes:                                                                      */
/* I[SESSION]/\sessionActiveRoles [SESSION*Role];sessionActiveRoles [SESSION*Role]~ */
/* sessionActiveRoles [SESSION*Role]                                                */
/* -------------------------------------------------------------------------------- */
CREATE TABLE "sessionActiveRoles"
     ( "SESSION" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SESSION", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "sessionActiveRoles_0" ON "sessionActiveRoles" ("SESSION");
CREATE INDEX "sessionActiveRoles_1" ON "sessionActiveRoles" ("Role");
/* ---------------------------------------------------------------------------------- */
/* Plug sessionAllowedRoles                                                           */
/*                                                                                    */
/* attributes:                                                                        */
/* I[SESSION]/\sessionAllowedRoles [SESSION*Role];sessionAllowedRoles [SESSION*Role]~ */
/* sessionAllowedRoles [SESSION*Role]                                                 */
/* ---------------------------------------------------------------------------------- */
CREATE TABLE "sessionAllowedRoles"
     ( "SESSION" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SESSION", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "sessionAllowedRoles_0" ON "sessionAllowedRoles" ("SESSION");
CREATE INDEX "sessionAllowedRoles_1" ON "sessionAllowedRoles" ("Role");
/* -------------------------------------------------------------------------------- */
/* Plug sessionProjects                                                             */
/*                                                                                  */
/* attributes:                                                                      */
/* I[SESSION]/\sessionProjects [SESSION*Project];sessionProjects [SESSION*Project]~ */
/* sessionProjects [SESSION*Project]                                                */
/* -------------------------------------------------------------------------------- */
CREATE TABLE "sessionProjects"
     ( "SESSION" VARCHAR(255) NOT NULL /* OBJECT */
     , "Project" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SESSION", "Project")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "sessionProjects_0" ON "sessionProjects" ("SESSION");
CREATE INDEX "sessionProjects_1" ON "sessionProjects" ("Project");
/* ---------------------------------------------------------------------------------- */
/* Plug skosAltLabel                                                                  */
/*                                                                                    */
/* attributes:                                                                        */
/* I[SkosConcept]/\skosAltLabel [SkosConcept*Label];skosAltLabel [SkosConcept*Label]~ */
/* skosAltLabel [SkosConcept*Label]                                                   */
/* ---------------------------------------------------------------------------------- */
CREATE TABLE "skosAltLabel"
     ( "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "Label" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SkosConcept", "Label")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosAltLabel_0" ON "skosAltLabel" ("SkosConcept");
CREATE INDEX "skosAltLabel_1" ON "skosAltLabel" ("Label");
/* -------------------------------------------------------------------------------------------- */
/* Plug skosBroader                                                                             */
/*                                                                                              */
/* attributes:                                                                                  */
/* I[SkosConcept]/\skosBroader [SkosConcept*SkosConcept];skosBroader [SkosConcept*SkosConcept]~ */
/* skosBroader [SkosConcept*SkosConcept]                                                        */
/* -------------------------------------------------------------------------------------------- */
CREATE TABLE "skosBroader"
     ( "SrcSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcSkosConcept", "TgtSkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosBroader_0" ON "skosBroader" ("SrcSkosConcept");
CREATE INDEX "skosBroader_1" ON "skosBroader" ("TgtSkosConcept");
/* ---------------------------------------- */
/* Plug SkosConcept                         */
/*                                          */
/* attributes:                              */
/* I[SkosConcept]                           */
/* conceptLocalName [SkosConcept*Name]      */
/* conceptSeqNr [SkosConcept*SeqNr]         */
/* dateAdded [SkosConcept*Date]             */
/* dateRemoved [SkosConcept*Date]           */
/* dctReferences [SkosConcept*URL]          */
/* hideTreeExport [SkosConcept*SkosConcept] */
/* skosDefinition [SkosConcept*Definition]  */
/* skosInScheme [SkosConcept*Taxonomy]      */
/* skosPrefLabel [SkosConcept*Label]        */
/* ---------------------------------------- */
CREATE TABLE "SkosConcept"
     ( "SkosConcept" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "conceptLocalName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "conceptSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , "dateAdded" DATE DEFAULT NULL /* DATE */
     , "dateRemoved" DATE DEFAULT NULL /* DATE */
     , "dctReferences" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "hideTreeExport" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "skosDefinition" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "skosInScheme" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "skosPrefLabel" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SkosConcept_0" ON "SkosConcept" ("conceptLocalName");
CREATE INDEX "SkosConcept_1" ON "SkosConcept" ("conceptSeqNr");
CREATE INDEX "SkosConcept_2" ON "SkosConcept" ("dateAdded");
CREATE INDEX "SkosConcept_3" ON "SkosConcept" ("dateRemoved");
CREATE INDEX "SkosConcept_4" ON "SkosConcept" ("hideTreeExport");
CREATE INDEX "SkosConcept_5" ON "SkosConcept" ("skosInScheme");
CREATE INDEX "SkosConcept_6" ON "SkosConcept" ("skosPrefLabel");
/* ---------------------------------------------------------------------------------------------- */
/* Plug skosNarrower                                                                              */
/*                                                                                                */
/* attributes:                                                                                    */
/* I[SkosConcept]/\skosNarrower [SkosConcept*SkosConcept];skosNarrower [SkosConcept*SkosConcept]~ */
/* skosNarrower [SkosConcept*SkosConcept]                                                         */
/* ---------------------------------------------------------------------------------------------- */
CREATE TABLE "skosNarrower"
     ( "SrcSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , "TgtSkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SrcSkosConcept", "TgtSkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "skosNarrower_0" ON "skosNarrower" ("SrcSkosConcept");
CREATE INDEX "skosNarrower_1" ON "skosNarrower" ("TgtSkosConcept");
/* ----------- */
/* Plug Solution */
/*             */
/* attributes: */
/* I[Solution] */
/* ----------- */
CREATE TABLE "Solution"
     ( "Solution" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* -------------------------------------------------------------------------------------------------------------- */
/* Plug specCreatedByOrg                                                                                          */
/*                                                                                                                */
/* attributes:                                                                                                    */
/* I[Specification]/\specCreatedByOrg [Specification*Organization];specCreatedByOrg [Specification*Organization]~ */
/* specCreatedByOrg [Specification*Organization]                                                                  */
/* -------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "specCreatedByOrg"
     ( "Specification" VARCHAR(255) NOT NULL /* OBJECT */
     , "Organization" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("Specification", "Organization")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specCreatedByOrg_0" ON "specCreatedByOrg" ("Specification");
CREATE INDEX "specCreatedByOrg_1" ON "specCreatedByOrg" ("Organization");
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specDocumentation_0" ON "specDocumentation" ("Specification");
CREATE INDEX "specDocumentation_1" ON "specDocumentation" ("FileObject");
/* ------------------------------------------------ */
/* Plug Specification                               */
/*                                                  */
/* attributes:                                      */
/* I[Specification]                                 */
/* I[MessageModel]                                  */
/* I[Ontology]                                      */
/* I[TechnicalStandard]                             */
/* I[ExternalSpecification]                         */
/* I[Taxonomy]                                      */
/* I[JsonSchemaSpecification]                       */
/* isHighlighted [Specification*Specification]      */
/* specDescription [Specification*Description]      */
/* specIconFile [Specification*FilePath]            */
/* specIconFileObject [Specification*FileObject]    */
/* specId [Specification*Identifier]                */
/* specName [Specification*Name]                    */
/* specProject [Specification*Project]              */
/* specSeqNr [Specification*SeqNr]                  */
/* specShortDescription [Specification*Description] */
/* taxonomyExternalUrl [Taxonomy*URL]               */
/* taxonomyIsExternal [Taxonomy*Taxonomy]           */
/* taxonomyIsSubset [Taxonomy*Taxonomy]             */
/* taxonomyURI [Taxonomy*URI]                       */
/* ------------------------------------------------ */
CREATE TABLE "Specification"
     ( "Specification" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "MessageModel" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "Ontology" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "TechnicalStandard" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "ExternalSpecification" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "Taxonomy" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "JsonSchemaSpecification" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isHighlighted" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "specDescription" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "specIconFile" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specIconFileObject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "specId" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specName" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "specProject" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "specSeqNr" BIGINT DEFAULT NULL /* INTEGER */
     , "specShortDescription" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "taxonomyExternalUrl" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "taxonomyIsExternal" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "taxonomyIsSubset" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "taxonomyURI" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Specification")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Specification_0" ON "Specification" ("MessageModel");
CREATE INDEX "Specification_1" ON "Specification" ("Ontology");
CREATE INDEX "Specification_2" ON "Specification" ("TechnicalStandard");
CREATE INDEX "Specification_3" ON "Specification" ("ExternalSpecification");
CREATE INDEX "Specification_4" ON "Specification" ("Taxonomy");
CREATE INDEX "Specification_5" ON "Specification" ("JsonSchemaSpecification");
CREATE INDEX "Specification_6" ON "Specification" ("isHighlighted");
CREATE INDEX "Specification_7" ON "Specification" ("specIconFile");
CREATE INDEX "Specification_8" ON "Specification" ("specIconFileObject");
CREATE INDEX "Specification_9" ON "Specification" ("specId");
CREATE INDEX "Specification_10" ON "Specification" ("specName");
CREATE INDEX "Specification_11" ON "Specification" ("specProject");
CREATE INDEX "Specification_12" ON "Specification" ("specSeqNr");
CREATE INDEX "Specification_13" ON "Specification" ("taxonomyIsExternal");
CREATE INDEX "Specification_14" ON "Specification" ("taxonomyIsSubset");
CREATE INDEX "Specification_15" ON "Specification" ("taxonomyURI");
/* ------------------------------------------------ */
/* Plug SpecVersion                                 */
/*                                                  */
/* attributes:                                      */
/* I[SpecVersion]                                   */
/* I[MessageModelVersion]                           */
/* I[OntologyVersion]                               */
/* I[TechStandardVersion]                           */
/* I[ExternalSpecificationVersion]                  */
/* I[TaxonomyVersion]                               */
/* I[JsonSchemaSpecVersion]                         */
/* autoAdd [TaxonomyVersion*TaxonomyVersion]        */
/* content [OntologyVersion*HugeContent]            */
/* externalUrl [JsonSchemaSpecVersion*URL]          */
/* hasPredecessor [SpecVersion*SpecVersion]         */
/* hideTreeExport [TaxonomyVersion*TaxonomyVersion] */
/* isBackwardsCompatible [SpecVersion*SpecVersion]  */
/* isHighlighted [SpecVersion*SpecVersion]          */
/* isLocked [SpecVersion*SpecVersion]               */
/* isPublished [SpecVersion*SpecVersion]            */
/* isVersionOf [SpecVersion*Specification]          */
/* localContent [JsonSchemaSpecVersion*HugeContent] */
/* prefLanguage [SpecVersion*Language]              */
/* publicationDate [SpecVersion*Date]               */
/* releaseNotes [SpecVersion*Note]                  */
/* rootNode [MessageModelVersion*Message]           */
/* taxonomyVersionURI [TaxonomyVersion*URI]         */
/* versionId [SpecVersion*VersionId]                */
/* versionStatus [SpecVersion*VersionStatus]        */
/* ------------------------------------------------ */
CREATE TABLE "SpecVersion"
     ( "SpecVersion" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "MessageModelVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "OntologyVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "TechStandardVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "ExternalSpecificationVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "TaxonomyVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "JsonSchemaSpecVersion" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "autoAdd" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "content" MEDIUMTEXT DEFAULT NULL /* HUGEALPHANUMERIC */
     , "externalUrl" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "hasPredecessor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "hideTreeExport" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isBackwardsCompatible" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isHighlighted" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isLocked" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isPublished" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isVersionOf" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "localContent" MEDIUMTEXT DEFAULT NULL /* HUGEALPHANUMERIC */
     , "prefLanguage" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "publicationDate" DATE DEFAULT NULL /* DATE */
     , "releaseNotes" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "rootNode" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "taxonomyVersionURI" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "versionId" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "versionStatus" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("SpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SpecVersion_0" ON "SpecVersion" ("MessageModelVersion");
CREATE INDEX "SpecVersion_1" ON "SpecVersion" ("OntologyVersion");
CREATE INDEX "SpecVersion_2" ON "SpecVersion" ("TechStandardVersion");
CREATE INDEX "SpecVersion_3" ON "SpecVersion" ("ExternalSpecificationVersion");
CREATE INDEX "SpecVersion_4" ON "SpecVersion" ("TaxonomyVersion");
CREATE INDEX "SpecVersion_5" ON "SpecVersion" ("JsonSchemaSpecVersion");
CREATE INDEX "SpecVersion_6" ON "SpecVersion" ("autoAdd");
CREATE INDEX "SpecVersion_7" ON "SpecVersion" ("hasPredecessor");
CREATE INDEX "SpecVersion_8" ON "SpecVersion" ("hideTreeExport");
CREATE INDEX "SpecVersion_9" ON "SpecVersion" ("isBackwardsCompatible");
CREATE INDEX "SpecVersion_10" ON "SpecVersion" ("isHighlighted");
CREATE INDEX "SpecVersion_11" ON "SpecVersion" ("isLocked");
CREATE INDEX "SpecVersion_12" ON "SpecVersion" ("isPublished");
CREATE INDEX "SpecVersion_13" ON "SpecVersion" ("isVersionOf");
CREATE INDEX "SpecVersion_14" ON "SpecVersion" ("prefLanguage");
CREATE INDEX "SpecVersion_15" ON "SpecVersion" ("publicationDate");
CREATE INDEX "SpecVersion_16" ON "SpecVersion" ("rootNode");
CREATE INDEX "SpecVersion_17" ON "SpecVersion" ("taxonomyVersionURI");
CREATE INDEX "SpecVersion_18" ON "SpecVersion" ("versionId");
CREATE INDEX "SpecVersion_19" ON "SpecVersion" ("versionStatus");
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "specVersionDocumentation_0" ON "specVersionDocumentation" ("SpecVersion");
CREATE INDEX "specVersionDocumentation_1" ON "specVersionDocumentation" ("FileObject");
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Subscription_0" ON "Subscription" ("account");
CREATE INDEX "Subscription_1" ON "Subscription" ("endDateTime");
CREATE INDEX "Subscription_2" ON "Subscription" ("startDateTime");
CREATE INDEX "Subscription_3" ON "Subscription" ("type");
/* -------------------------------------------- */
/* Plug SubscriptionType                        */
/*                                              */
/* attributes:                                  */
/* I[SubscriptionType]                          */
/* community [SubscriptionType*Community]       */
/* id [SubscriptionType*Identifier]             */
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "subscriptionTypeGroup_0" ON "subscriptionTypeGroup" ("SubscriptionType");
CREATE INDEX "subscriptionTypeGroup_1" ON "subscriptionTypeGroup" ("Group");
/* ---------------------------------------------------- */
/* Plug SyntaxBinding                                   */
/*                                                      */
/* attributes:                                          */
/* I[SyntaxBinding]                                     */
/* bindingFor [SyntaxBinding*MessageModelVersion]       */
/* includeGeneratedSchema [SyntaxBinding*SyntaxBinding] */
/* name [SyntaxBinding*Name]                            */
/* rootSchema [SyntaxBinding*XSDFile]                   */
/* syntaxType [SyntaxBinding*SyntaxType]                */
/* validateBRs [SyntaxBinding*SyntaxBinding]            */
/* validateCodelists [SyntaxBinding*SyntaxBinding]      */
/* validateSchema [SyntaxBinding*SyntaxBinding]         */
/* validatorEnabled [SyntaxBinding*SyntaxBinding]       */
/* ---------------------------------------------------- */
CREATE TABLE "SyntaxBinding"
     ( "SyntaxBinding" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "bindingFor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "includeGeneratedSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "rootSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "syntaxType" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateBRs" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateCodelists" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validatorEnabled" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxBinding")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SyntaxBinding_0" ON "SyntaxBinding" ("bindingFor");
CREATE INDEX "SyntaxBinding_1" ON "SyntaxBinding" ("includeGeneratedSchema");
CREATE INDEX "SyntaxBinding_2" ON "SyntaxBinding" ("name");
CREATE INDEX "SyntaxBinding_3" ON "SyntaxBinding" ("rootSchema");
CREATE INDEX "SyntaxBinding_4" ON "SyntaxBinding" ("syntaxType");
CREATE INDEX "SyntaxBinding_5" ON "SyntaxBinding" ("validateBRs");
CREATE INDEX "SyntaxBinding_6" ON "SyntaxBinding" ("validateCodelists");
CREATE INDEX "SyntaxBinding_7" ON "SyntaxBinding" ("validateSchema");
CREATE INDEX "SyntaxBinding_8" ON "SyntaxBinding" ("validatorEnabled");
/* ---------------------------------------------------------------------------------------------------------------------- */
/* Plug syntaxExampleObject                                                                                               */
/*                                                                                                                        */
/* attributes:                                                                                                            */
/* I[SyntaxBinding]/\syntaxExampleObject [SyntaxBinding*ExampleObject];syntaxExampleObject [SyntaxBinding*ExampleObject]~ */
/* syntaxExampleObject [SyntaxBinding*ExampleObject]                                                                      */
/* ---------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "syntaxExampleObject"
     ( "SyntaxBinding" VARCHAR(255) NOT NULL /* OBJECT */
     , "ExampleObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxBinding", "ExampleObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "syntaxExampleObject_0" ON "syntaxExampleObject" ("SyntaxBinding");
CREATE INDEX "syntaxExampleObject_1" ON "syntaxExampleObject" ("ExampleObject");
/* ---------------------------------------------------------------------------------------------------------------------------------- */
/* Plug syntaxSchematronObject                                                                                                        */
/*                                                                                                                                    */
/* attributes:                                                                                                                        */
/* I[SyntaxBinding]/\syntaxSchematronObject [SyntaxBinding*SchematronObject];syntaxSchematronObject [SyntaxBinding*SchematronObject]~ */
/* syntaxSchematronObject [SyntaxBinding*SchematronObject]                                                                            */
/* ---------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "syntaxSchematronObject"
     ( "SyntaxBinding" VARCHAR(255) NOT NULL /* OBJECT */
     , "SchematronObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxBinding", "SchematronObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "syntaxSchematronObject_0" ON "syntaxSchematronObject" ("SyntaxBinding");
CREATE INDEX "syntaxSchematronObject_1" ON "syntaxSchematronObject" ("SchematronObject");
/* ------------- */
/* Plug SyntaxType */
/*               */
/* attributes:   */
/* I[SyntaxType] */
/* ------------- */
CREATE TABLE "SyntaxType"
     ( "SyntaxType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------------------------------------------------------------------------------------- */
/* Plug taxonomyIsUnionOf                                                                    */
/*                                                                                           */
/* attributes:                                                                               */
/* I[Taxonomy]/\taxonomyIsUnionOf [Taxonomy*Taxonomy];taxonomyIsUnionOf [Taxonomy*Taxonomy]~ */
/* taxonomyIsUnionOf [Taxonomy*Taxonomy]                                                     */
/* ----------------------------------------------------------------------------------------- */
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
/* ------------------------------------------------------------------------------------------------------------------------------------------------------ */
/* Plug taxonomyVersionContainsSkosConcept                                                                                                                */
/*                                                                                                                                                        */
/* attributes:                                                                                                                                            */
/* I[TaxonomyVersion]/\taxonomyVersionContainsSkosConcept [TaxonomyVersion*SkosConcept];taxonomyVersionContainsSkosConcept [TaxonomyVersion*SkosConcept]~ */
/* taxonomyVersionContainsSkosConcept [TaxonomyVersion*SkosConcept]                                                                                       */
/* ------------------------------------------------------------------------------------------------------------------------------------------------------ */
CREATE TABLE "taxonomyVersionContainsSkosConcept"
     ( "TaxonomyVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("TaxonomyVersion", "SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "taxonomyVersionContainsSkosConcept_0" ON "taxonomyVersionContainsSkosConcept" ("TaxonomyVersion");
CREATE INDEX "taxonomyVersionContainsSkosConcept_1" ON "taxonomyVersionContainsSkosConcept" ("SkosConcept");
/* ------------------------------------------------------------------------------------------------------------------------------------------ */
/* Plug taxonomyVersionHasTopConcept                                                                                                          */
/*                                                                                                                                            */
/* attributes:                                                                                                                                */
/* I[TaxonomyVersion]/\taxonomyVersionHasTopConcept [TaxonomyVersion*SkosConcept];taxonomyVersionHasTopConcept [TaxonomyVersion*SkosConcept]~ */
/* taxonomyVersionHasTopConcept [TaxonomyVersion*SkosConcept]                                                                                 */
/* ------------------------------------------------------------------------------------------------------------------------------------------ */
CREATE TABLE "taxonomyVersionHasTopConcept"
     ( "TaxonomyVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "SkosConcept" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("TaxonomyVersion", "SkosConcept")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "taxonomyVersionHasTopConcept_0" ON "taxonomyVersionHasTopConcept" ("TaxonomyVersion");
CREATE INDEX "taxonomyVersionHasTopConcept_1" ON "taxonomyVersionHasTopConcept" ("SkosConcept");
/* ----------- */
/* Plug Title  */
/*             */
/* attributes: */
/* I[Title]    */
/* ----------- */
CREATE TABLE "Title"
     ( "Title" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Title_0" ON "Title" ("Title");
/* ----------- */
/* Plug URI    */
/*             */
/* attributes: */
/* I[URI]      */
/* ----------- */
CREATE TABLE "URI"
     ( "URI" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "URI_0" ON "URI" ("URI");
/* ----------- */
/* Plug URL    */
/*             */
/* attributes: */
/* I[URL]      */
/* ----------- */
CREATE TABLE "URL"
     ( "URL" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
/* ----------- */
/* Plug UserID */
/*             */
/* attributes: */
/* I[UserID]   */
/* ----------- */
CREATE TABLE "UserID"
     ( "UserID" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "UserID_0" ON "UserID" ("UserID");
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
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "usesDefinitionsFrom_0" ON "usesDefinitionsFrom" ("MessageModelVersion");
CREATE INDEX "usesDefinitionsFrom_1" ON "usesDefinitionsFrom" ("OntologyVersion");
/* ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug usesJsonSchemaDefinitionsFrom                                                                                                                                           */
/*                                                                                                                                                                              */
/* attributes:                                                                                                                                                                  */
/* I[MessageModelVersion]/\usesJsonSchemaDefinitionsFrom [MessageModelVersion*JsonSchemaSpecVersion];usesJsonSchemaDefinitionsFrom [MessageModelVersion*JsonSchemaSpecVersion]~ */
/* usesJsonSchemaDefinitionsFrom [MessageModelVersion*JsonSchemaSpecVersion]                                                                                                    */
/* ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "usesJsonSchemaDefinitionsFrom"
     ( "MessageModelVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , "JsonSchemaSpecVersion" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("MessageModelVersion", "JsonSchemaSpecVersion")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "usesJsonSchemaDefinitionsFrom_0" ON "usesJsonSchemaDefinitionsFrom" ("MessageModelVersion");
CREATE INDEX "usesJsonSchemaDefinitionsFrom_1" ON "usesJsonSchemaDefinitionsFrom" ("JsonSchemaSpecVersion");
/* ----------- */
/* Plug Value  */
/*             */
/* attributes: */
/* I[Value]    */
/* ----------- */
CREATE TABLE "Value"
     ( "Value" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Value_0" ON "Value" ("Value");
/* ------------ */
/* Plug VersionId */
/*              */
/* attributes:  */
/* I[VersionId] */
/* ------------ */
CREATE TABLE "VersionId"
     ( "VersionId" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "VersionId_0" ON "VersionId" ("VersionId");
/* ---------------- */
/* Plug VersionStatus */
/*                  */
/* attributes:      */
/* I[VersionStatus] */
/* ---------------- */
CREATE TABLE "VersionStatus"
     ( "VersionStatus" VARCHAR(255) NOT NULL /* ALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "VersionStatus_0" ON "VersionStatus" ("VersionStatus");
/* -------------- */
/* Plug XSLTPattern */
/*                */
/* attributes:    */
/* I[XSLTPattern] */
/* -------------- */
CREATE TABLE "XSLTPattern"
     ( "XSLTPattern" TEXT NOT NULL /* BIGALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;