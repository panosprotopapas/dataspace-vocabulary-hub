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
