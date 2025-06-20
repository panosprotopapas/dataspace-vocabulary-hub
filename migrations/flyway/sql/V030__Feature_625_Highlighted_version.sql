ALTER TABLE SpecVersion ADD isHighlighted VARCHAR(255) DEFAULT NULL AFTER isBackwardsCompatible;
CREATE INDEX "SpecVersion_isHighlighted" ON "SpecVersion" ("isHighlighted");
