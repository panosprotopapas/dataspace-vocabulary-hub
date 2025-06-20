CREATE TABLE IF NOT EXISTS "messenger_messages" (
  "id" bigint(20) NOT NULL AUTO_INCREMENT,
  "body" longtext NOT NULL,
  "headers" longtext NOT NULL,
  "queue_name" varchar(190) NOT NULL,
  "created_at" datetime NOT NULL COMMENT '(DC2Type:datetime_immutable)',
  "available_at" datetime NOT NULL COMMENT '(DC2Type:datetime_immutable)',
  "delivered_at" datetime DEFAULT NULL COMMENT '(DC2Type:datetime_immutable)',
  PRIMARY KEY ("id"),
  KEY "IDX_75EA56E0FB7336F0" ("queue_name"),
  KEY "IDX_75EA56E0E3BD61CE" ("available_at"),
  KEY "IDX_75EA56E016BA31DB" ("delivered_at")
);
