DROP TABLE IF EXISTS "__ampersand_model_history__";
CREATE TABLE "__ampersand_model_history__"
    ( "id" INT PRIMARY KEY AUTO_INCREMENT
    , "compilerVersion" VARCHAR(255) NOT NULL
    , "checksum" VARCHAR(255) NOT NULL
    , "installed_on" TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
    , ROW_FORMAT = DYNAMIC
;
INSERT INTO "__ampersand_model_history__" ("id", "compilerVersion", "checksum") VALUES (0, 'init', 'init');