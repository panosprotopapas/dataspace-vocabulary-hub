/* ----------------------------------------------- */
/* Plug SyntaxBinding                              */
/*                                                 */
/* attributes:                                     */
/* I[SyntaxBinding]                                */
/* I[JsonSyntaxBinding]                            */
/* I[XmlSyntaxBinding]                             */
/* bindingFor [SyntaxBinding*Message]              */
/* rootSchema [XmlSyntaxBinding*XSDFile]           */
/* validateBRs [SyntaxBinding*SyntaxBinding]       */
/* validateCodelists [SyntaxBinding*SyntaxBinding] */
/* validateSchema [SyntaxBinding*SyntaxBinding]    */
/* validatorEnabled [SyntaxBinding*SyntaxBinding]  */
/* ----------------------------------------------- */
CREATE TABLE "SyntaxBinding"
     ( "SyntaxBinding" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "JsonSyntaxBinding" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "XmlSyntaxBinding" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "bindingFor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "rootSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateBRs" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateCodelists" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validateSchema" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "validatorEnabled" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("SyntaxBinding")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SyntaxBinding_0" ON "SyntaxBinding" ("JsonSyntaxBinding");
CREATE INDEX "SyntaxBinding_1" ON "SyntaxBinding" ("XmlSyntaxBinding");
CREATE INDEX "SyntaxBinding_2" ON "SyntaxBinding" ("bindingFor");
CREATE INDEX "SyntaxBinding_3" ON "SyntaxBinding" ("name");
CREATE INDEX "SyntaxBinding_4" ON "SyntaxBinding" ("rootSchema");
CREATE INDEX "SyntaxBinding_5" ON "SyntaxBinding" ("validateBRs");
CREATE INDEX "SyntaxBinding_6" ON "SyntaxBinding" ("validateCodelists");
CREATE INDEX "SyntaxBinding_7" ON "SyntaxBinding" ("validateSchema");
CREATE INDEX "SyntaxBinding_8" ON "SyntaxBinding" ("validatorEnabled");

/* ------------------------------------------------------------------------------------------------------------------------------------------------- */
/* Plug xmlSyntaxSchematronObject                                                                                                                    */
/*                                                                                                                                                   */
/* attributes:                                                                                                                                       */
/* I[XmlSyntaxBinding]/\xmlSyntaxSchematronObject [XmlSyntaxBinding*SchematronObject];xmlSyntaxSchematronObject [XmlSyntaxBinding*SchematronObject]~ */
/* xmlSyntaxSchematronObject [XmlSyntaxBinding*SchematronObject]                                                                                     */
/* ------------------------------------------------------------------------------------------------------------------------------------------------- */
CREATE TABLE "xmlSyntaxSchematronObject"
     ( "XmlSyntaxBinding" VARCHAR(255) NOT NULL /* OBJECT */
     , "SchematronObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("XmlSyntaxBinding", "SchematronObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "xmlSyntaxSchematronObject_0" ON "xmlSyntaxSchematronObject" ("XmlSyntaxBinding");
CREATE INDEX "xmlSyntaxSchematronObject_1" ON "xmlSyntaxSchematronObject" ("SchematronObject");

/* ----------------------------------------------------- */
/* Plug SchematronObject                                 */
/*                                                       */
/* attributes:                                           */
/* I[SchematronObject]                                   */
/* content [SchematronObject*SchematronContent]          */
/* fileRef [SchematronObject*FileObject]                 */
/* name [SchematronObject*Name]                          */
/* selectedByDefault [SchematronObject*SchematronObject] */
/* ----------------------------------------------------- */
CREATE TABLE "SchematronObject"
     ( "SchematronObject" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "content" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "fileRef" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "name" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , "selectedByDefault" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("SchematronObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "SchematronObject_0" ON "SchematronObject" ("fileRef");
CREATE INDEX "SchematronObject_1" ON "SchematronObject" ("name");
CREATE INDEX "SchematronObject_2" ON "SchematronObject" ("selectedByDefault");