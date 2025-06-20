SET SQL_SAFE_UPDATES=0;
-- Lower all copy flags because they might be raised yet due to a bug introduced earlier
-- See comments at RULE "Copy data from predecessor" in T4SMM-Module-Messages.adl
UPDATE Element SET cpExampleFromPred = NULL;
UPDATE Element SET cpNotesFromPred = NULL;
UPDATE Element SET cpMetadataFromPred = NULL;