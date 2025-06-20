-- Add relations elmPropertyUri and elmClassUri
ALTER TABLE Element ADD elmPropertyUri VARCHAR(255) DEFAULT NULL AFTER elmType;
ALTER TABLE Element ADD elmClassUri VARCHAR(255) DEFAULT NULL AFTER elmPropertyUri;
CREATE INDEX "Element_elmPropertyUri" ON "Element" ("elmPropertyUri");
CREATE INDEX "Element_elmClassUri" ON "Element" ("elmClassUri");