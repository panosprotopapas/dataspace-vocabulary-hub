CREATE TABLE "ElementMapping"
     ( "ElementMapping" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "partOfMessageMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "srcOfMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "tgtOfMapping" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("ElementMapping")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "ElementMapping_0" ON "ElementMapping" ("partOfMessageMapping");
CREATE INDEX "ElementMapping_1" ON "ElementMapping" ("srcOfMapping");
CREATE INDEX "ElementMapping_2" ON "ElementMapping" ("tgtOfMapping");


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


CREATE TABLE "MappingAnnotation"
     ( "MappingAnnotation" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "description" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("MappingAnnotation")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MappingAnnotation_0" ON "MappingAnnotation" ("description");


CREATE TABLE "MessageMapping"
     ( "MessageMapping" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "mappingFor" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "targetMessageLink" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , PRIMARY KEY ("MessageMapping")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "MessageMapping_0" ON "MessageMapping" ("mappingFor");
CREATE INDEX "MessageMapping_1" ON "MessageMapping" ("targetMessageLink");