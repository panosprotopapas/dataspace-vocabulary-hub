CREATE TABLE "Issue"
     ( "Issue" VARCHAR(255) UNIQUE NOT NULL /* OBJECT */
     , "assignedTo" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "dateCreated" DATE DEFAULT NULL /* DATE */
     , "iid" BIGINT DEFAULT NULL /* INTEGER */
     , "isOpen" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "isProcessedByExecEngine" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "newCrp" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "project" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "request" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "solution" TEXT DEFAULT NULL /* BIGALPHANUMERIC */
     , "submitter" VARCHAR(255) DEFAULT NULL /* OBJECT */
     , "title" VARCHAR(255) DEFAULT NULL /* ALPHANUMERIC */
     , PRIMARY KEY ("Issue")
     , "ts_insertupdate" TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
     ) ENGINE     = InnoDB DEFAULT CHARACTER SET UTF8MB4 COLLATE UTF8MB4_NOPAD_BIN
     , ROW_FORMAT = DYNAMIC
;
CREATE INDEX "Issue_0" ON "Issue" ("assignedTo");
CREATE INDEX "Issue_1" ON "Issue" ("dateCreated");
CREATE INDEX "Issue_2" ON "Issue" ("iid");
CREATE INDEX "Issue_3" ON "Issue" ("isOpen");
CREATE INDEX "Issue_4" ON "Issue" ("isProcessedByExecEngine");
CREATE INDEX "Issue_5" ON "Issue" ("project");
CREATE INDEX "Issue_6" ON "Issue" ("submitter");
CREATE INDEX "Issue_7" ON "Issue" ("title");

INSERT INTO Issue (
    "Issue",
    "assignedTo",
    "dateCreated",
    "iid",
    "isOpen",
    "isProcessedByExecEngine",
    "newCrp",
    "project",
    "request",
    "solution",
    "submitter",
    "title",
    "ts_insertupdate"
) (
    SELECT
        "ChangeRequest",
        "crAssignedTo",
        "crDateCreated",
        "crId",
        "crOpen",
        "crProcessedByExecEngine",
        "newCrp",
        "crProject",
        "crRequest",
        "crSolution",
        "crSubmitter",
        "crTitle",
        "ts_insertupdate"
    FROM ChangeRequest
);

RENAME TABLE crAbout TO issueAbout;
ALTER TABLE issueAbout CHANGE COLUMN ChangeRequest Issue VARCHAR(255) NOT NULL;

RENAME TABLE crAttachment TO issueAttachment;
ALTER TABLE issueAttachment CHANGE COLUMN ChangeRequest Issue VARCHAR(255) NOT NULL;

RENAME TABLE CRID_AI TO IssueIID_AI;
ALTER TABLE IssueIID_AI CHANGE COLUMN CRID_AI IssueIID_AI BIGINT NOT NULL;

RENAME TABLE crLabel TO issueLabel;
ALTER TABLE issueLabel CHANGE COLUMN ChangeRequest Issue VARCHAR(255) NOT NULL;

RENAME TABLE crSupportedBy TO issueSupportedBy;
ALTER TABLE issueSupportedBy CHANGE COLUMN ChangeRequest Issue VARCHAR(255) NOT NULL;

RENAME TABLE meetingCRs TO meetingIssue;
ALTER TABLE meetingIssue CHANGE COLUMN ChangeRequest Issue VARCHAR(255) NOT NULL;