ALTER TABLE "SyntaxBinding"
    ADD COLUMN "includeGeneratedSchema" VARCHAR(255) DEFAULT NULL AFTER "bindingFor";
CREATE INDEX "SyntaxBinding_includeGeneratedSchema" ON "SyntaxBinding" ("includeGeneratedSchema");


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