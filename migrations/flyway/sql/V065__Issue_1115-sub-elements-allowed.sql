ALTER TABLE element ADD elmAllowAdditionalProperties VARCHAR(255) DEFAULT NULL AFTER elmIsSubOf;
CREATE INDEX "Element_elmAllowAdditionalPropertiesi" ON "Element" ("elmAllowAdditionalProperties");