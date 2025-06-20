CREATE TABLE "xmlSyntaxExampleObject"
     ( "XmlSyntaxBinding" VARCHAR(255) NOT NULL /* OBJECT */
     , "XMLExampleObject" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("XmlSyntaxBinding", "XMLExampleObject")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8 COLLATE UTF8_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "xmlSyntaxExampleObject_0" ON "xmlSyntaxExampleObject" ("XmlSyntaxBinding");
CREATE INDEX "xmlSyntaxExampleObject_1" ON "xmlSyntaxExampleObject" ("XMLExampleObject");