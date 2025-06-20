INSERT IGNORE INTO "PF_Interface" ("PF_Interface", "label", "isAPI", "isPublic")
VALUES ('Project', 'Project', 'Project', 'Project');

-- Add all roles
INSERT IGNORE INTO "pf_ifcRoles" ("PF_Interface", "Role")
SELECT 'Project', "Role"
FROM role;