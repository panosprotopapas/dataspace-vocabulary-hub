/* ------------------------------------------- */
/* Plug groupMembershipRoles                   */
/*                                             */
/* attributes:                                 */
/* I[GroupMembership]                          */
/* groupMembershipRoles [GroupMembership*Role] */
/* ------------------------------------------- */
CREATE TABLE "groupMembershipRoles"
     ( "GroupMembership" VARCHAR(255) NOT NULL /* OBJECT */
     , "Role" VARCHAR(255) NOT NULL /* OBJECT */
     , PRIMARY KEY ("GroupMembership", "Role")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "groupMembershipRoles_0" ON "groupMembershipRoles" ("GroupMembership");
CREATE INDEX "groupMembershipRoles_1" ON "groupMembershipRoles" ("Role");