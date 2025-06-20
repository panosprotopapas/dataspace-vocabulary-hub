ALTER TABLE "ElementMapping" ADD "tgtOfMappingLocal" VARCHAR(255) DEFAULT NULL AFTER "tgtOfMapping";
CREATE INDEX "ElementMapping_tgtOfMappingLocal" ON "ElementMapping" ("tgtOfMappingLocal");

ALTER TABLE "MessageMapping" ADD "description" TEXT DEFAULT NULL AFTER "MessageMapping";

ALTER TABLE "MessageMapping" ADD "targetMessageLocal" VARCHAR(255) DEFAULT NULL AFTER "targetMessageLink";
CREATE INDEX "MessageMapping_targetMessageLocal" ON "MessageMapping" ("targetMessageLocal");
