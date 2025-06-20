-- Add new column
ALTER TABLE Artefact ADD mngmtNote TEXT DEFAULT NULL AFTER artefactProject;

-- Migrate data
SET SQL_SAFE_UPDATES=0;
UPDATE Artefact a
JOIN mngmtNote m ON a.Artefact = m.Artefact
SET a.mngmtNote = m.Note;

-- Rename old table to indicate unused table
RENAME TABLE mngmtNote TO tmp_mngmtNote;
