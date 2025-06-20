DROP TABLE SubscriptionId;
ALTER TABLE accountSubscription CHANGE COLUMN SubscriptionId Identifier VARCHAR(255) NOT NULL;