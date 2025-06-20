ALTER TABLE Specification ADD specIconFileObject VARCHAR(255) DEFAULT NULL AFTER specIconFile;
CREATE INDEX "Specification_specIconFileObject" ON "Specification" ("specIconFileObject");
