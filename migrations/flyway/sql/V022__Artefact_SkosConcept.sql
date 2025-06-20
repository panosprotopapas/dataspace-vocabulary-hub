-- Artefact table
ALTER TABLE Artefact ADD aboutSkosConcept VARCHAR(255) DEFAULT NULL AFTER aboutElement;
CREATE INDEX "Artefact_aboutSkosConcept" ON "Artefact" ("aboutSkosConcept");