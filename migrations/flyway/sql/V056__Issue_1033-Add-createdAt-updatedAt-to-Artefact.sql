ALTER TABLE artefact 
ADD COLUMN createdAt DATETIME AFTER artefactProject, 
ADD COLUMN createdBy VARCHAR(255) AFTER createdAt;
CREATE INDEX "artefact_createdBy" ON artefact(createdBy);