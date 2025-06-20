-- Add new column to skosconcept
ALTER TABLE SkosConcept ADD hideTreeExport VARCHAR(255) DEFAULT NULL AFTER dctReferences;
CREATE INDEX "SkosConcept_hideTreeExport" ON "SkosConcept" ("hideTreeExport");

-- Add new column to spec version
ALTER TABLE SpecVersion ADD hideTreeExport VARCHAR(255) DEFAULT NULL AFTER hasPredecessor;
CREATE INDEX "SpecVersion_hideTreeExport" ON "SpecVersion" ("hideTreeExport");
