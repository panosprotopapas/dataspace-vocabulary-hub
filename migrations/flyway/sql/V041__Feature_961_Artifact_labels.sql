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
