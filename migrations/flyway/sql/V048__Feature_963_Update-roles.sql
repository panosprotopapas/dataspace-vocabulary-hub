UPDATE "pf_ifcroles"
SET "Role" = 'Reviewer'
WHERE "PF_Interface" = 'View_32_review_32_comments'
OR "PF_Interface" = 'Edit_32_review_32_comment';
