-- Remove relations that were already deprecated
ALTER TABLE Element DROP IF EXISTS eValidatorReady;
ALTER TABLE Element DROP IF EXISTS validateBRs;
ALTER TABLE Element DROP IF EXISTS validateCodelists;
ALTER TABLE Element DROP IF EXISTS validateSchema;

-- Specialization XMLExampleObject removed. ExampleObject stays
ALTER TABLE "ExampleObject" DROP "XMLExampleObject";

-- Concept XML --> CodeBlock
CREATE TABLE "CodeBlock"
     ( "CodeBlock" MEDIUMTEXT NOT NULL /* HUGEALPHANUMERIC */
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
INSERT INTO "CodeBlock" ("CodeBlock") SELECT "XML" FROM "XML";

-- Rename xmlExampleObjectXML to content
ALTER TABLE ExampleObject CHANGE COLUMN xmlExampleObjectXML content MEDIUMTEXT NULL;

-- Rename xmlSyntaxExampleObject to syntaxExampleObject
RENAME TABLE xmlSyntaxExampleObject TO syntaxExampleObject;
ALTER TABLE syntaxExampleObject CHANGE COLUMN XmlSyntaxBinding SyntaxBinding VARCHAR(255) NOT NULL;
ALTER TABLE syntaxExampleObject CHANGE COLUMN XMLExampleObject ExampleObject VARCHAR(255) NOT NULL;


-- Add concept SyntaxType, relation syntaxType
-- Set syntaxType to 'XML' for existing SyntaxBindings
CREATE TABLE "SyntaxType"
     ( "SyntaxType" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxType")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
INSERT INTO "SyntaxType" ("SyntaxType") VALUES ('XML'), ('JSON');

ALTER TABLE "SyntaxBinding" ADD syntaxType VARCHAR(255) DEFAULT NULL AFTER rootSchema;
CREATE INDEX "SyntaxBinding_syntaxType" ON "SyntaxBinding" ("syntaxType");
UPDATE "SyntaxBinding" SET "syntaxType" = 'XML' WHERE "syntaxType" IS NULL;


-- Remove specializations JsonSyntaxBinding and XmlSyntaxBinding. SyntaxBinding stays
ALTER TABLE "SyntaxBinding" DROP "JsonSyntaxBinding";
ALTER TABLE "SyntaxBinding" DROP "XmlSyntaxBinding";

-- Rename xmlSyntaxSchematronObject to syntaxSchematronObject
RENAME TABLE xmlSyntaxSchematronObject TO syntaxSchematronObject;
ALTER TABLE syntaxSchematronObject CHANGE COLUMN XmlSyntaxBinding SyntaxBinding VARCHAR(255) NOT NULL;

-- Rename inteface Edit XML syntax binding to Edit syntax binding
INSERT INTO "PF_Interface" ("PF_Interface", "label", "isAPI")
VALUES ('Edit_32_syntax_32_binding', 'Edit syntax binding', NULL);

INSERT INTO "pf_ifcRoles" ("PF_Interface", "Role")
VALUES ('Edit_32_syntax_32_binding', 'Beheerder');
