ALTER TABLE Element ADD cpFromPredProcessed VARCHAR(255) DEFAULT NULL AFTER elmHasPred;
CREATE INDEX "Element_cpFromPredProcessed" ON "Element" ("cpFromPredProcessed");

-- Set cpFromPredProcessed for current population to prevent unwanted copying
SET SQL_SAFE_UPDATES=0;
UPDATE Element SET cpFromPredProcessed = Element WHERE elmHasPred IS NOT NULL;

ALTER TABLE Element ADD cpMetadataFromPred VARCHAR(255) DEFAULT NULL AFTER cpNotesFromPred;
CREATE INDEX "Element_cpMetadataFromPred" ON "Element" ("cpMetadataFromPred");
