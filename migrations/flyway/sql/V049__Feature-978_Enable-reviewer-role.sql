-- Automatically add Reviewer role to accounts with Administrator, Beheerder and/or AccountManager roles
INSERT IGNORE INTO "accAllowedRoles" ("Account", "Role")
( 
    SELECT DISTINCT "Account", 'Reviewer'
    FROM "accAllowedRoles"
    WHERE "Role" = 'Administrator' 
    OR "Role" = 'Beheerder' 
    OR "Role" = 'Account_32_manager'
);

-- Allow in active sessions
INSERT IGNORE INTO "sessionAllowedRoles" ("SESSION", "Role")
(
    SELECT "SESSION", 'Reviewer'
    FROM "session"
    WHERE "sessionAccount" IN 
    ( 
        SELECT DISTINCT "Account"
        FROM "accAllowedRoles"
        WHERE "Role" = 'Administrator' 
        OR "Role" = 'Beheerder' 
        OR "Role" = 'Account_32_manager'
    )
);

-- Activate role in active sessions
INSERT IGNORE INTO "sessionActiveRoles" ("SESSION", "Role")
(
    SELECT "SESSION", 'Reviewer'
    FROM "session"
    WHERE "sessionAccount" IN 
    ( 
        SELECT DISTINCT "Account"
        FROM "accAllowedRoles"
        WHERE "Role" = 'Administrator' 
        OR "Role" = 'Beheerder' 
        OR "Role" = 'Account_32_manager'
    )
);
