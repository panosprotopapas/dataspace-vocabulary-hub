select '_SESSION' as src,
    issue.Issue as tgt,
    issue.iid as ifc_IID,
    issue.title as ifc_Title,
    issue.project as ifc_Project,
    p.projectName as ifc_ProjectLabel,
    issue.submitter as ifc_Submitter,
    a.accDisplayName as ifc_SubmitterLabel,
    issue.isOpen as ifc_Is_32_open,
    GROUP_CONCAT(l.LabelObject) as ifc_Labels,
    issue.dateCreated as ifc_Submitted,
    max(crp.crpDateCreated) as ifc_Last_32_comment,
    (
        SELECT count(*) FROM CRPost c
        WHERE c.crpConcerns = issue.Issue
    ) as ifc_NumberOfComments
FROM Issue issue
LEFT JOIN CRPost crp ON crp.crpConcerns = issue.Issue
LEFT JOIN issueLabel l ON l.Issue = issue.Issue
LEFT JOIN Account a ON a.Account = issue.submitter
LEFT JOIN Project p ON p.Project = issue.project
GROUP BY issue.Issue