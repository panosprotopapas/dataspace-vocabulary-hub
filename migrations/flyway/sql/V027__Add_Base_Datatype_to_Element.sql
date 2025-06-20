ALTER TABLE Element ADD elmBaseDatatypeUri VARCHAR(255) DEFAULT NULL AFTER elmClassUri;
CREATE INDEX "Element_elmBaseDatatypeUri" ON "Element" ("elmBaseDatatypeUri");
--TODO Migration logic for all existing elements? Or default string? Or no default and handle in generator?
--Migration logic would be, look up class URI in ontology and stroll down subclass of tree to find xml datatype, or none.
