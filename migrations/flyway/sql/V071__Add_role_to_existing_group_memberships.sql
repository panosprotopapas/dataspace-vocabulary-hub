/*
 *  For each existing GroupMembership, add the default role 'User' 
 *  into the groupMembership relation 
 */
INSERT INTO "groupMembershipRoles" (GroupMembership, Role)
SELECT GroupMembership, 'User' FROM "groupMembership";