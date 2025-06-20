ALTER TABLE "Metadata" ADD COLUMN "artefactMetadata" VARCHAR(255) DEFAULT NULL AFTER "Metadata";
CREATE INDEX "Metadata_artefactMetadata" ON "Metadata" ("artefactMetadata");

SET SQL_SAFE_UPDATES=0;
-- Filling of field based on join query.
UPDATE metadata m LEFT JOIN artefactMetadata am ON am.metadata = m.metadata
SET m.artefactMetadata = am.Artefact;

-- Drop artefactMetadata table will not happen now. Later through cleaning script.
