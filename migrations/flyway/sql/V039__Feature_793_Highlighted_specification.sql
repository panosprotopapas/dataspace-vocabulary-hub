ALTER TABLE Specification ADD isHighlighted VARCHAR(255) DEFAULT NULL AFTER specSeqNr;
CREATE INDEX "Specification_isHighlighted" ON "Specification" ("isHighlighted");
