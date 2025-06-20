-- Add elmLabel
ALTER TABLE Element ADD elmLabel VARCHAR(255) DEFAULT NULL AFTER elmName;
CREATE INDEX "Element_elmLabel" ON "Element" ("elmLabel");
UPDATE Element SET elmLabel = elmName;