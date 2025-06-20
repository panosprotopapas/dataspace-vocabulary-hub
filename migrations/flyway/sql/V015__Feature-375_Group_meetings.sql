DROP TABLE IF EXISTS meetingPresent;

ALTER TABLE Meeting ADD addAllGroupMembers VARCHAR(255) DEFAULT NULL AFTER meetingLocation;
CREATE INDEX "Meeting_addAllGroupMembers" ON "Meeting" ("addAllGroupMembers");