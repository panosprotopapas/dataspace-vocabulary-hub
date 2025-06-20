ALTER TABLE SkosConcept ADD conceptSeqNr BIGINT DEFAULT NULL AFTER conceptLocalName;
CREATE INDEX "SkosConcept_conceptSeqnr_Index" ON "SkosConcept" ("conceptSeqNr");
