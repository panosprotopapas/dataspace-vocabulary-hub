SELECT DISTINCT
    org.src as src,
    org.tgt as tgt,
    issue.iid as ifc_IID,
    issue.title as ifc_Title,
    issue.project as ifc_Project,
    p.projectName as ifc_ProjectLabel,
    issue.submitter as ifc_Submitter,
    a.accDisplayName as ifc_Submitter,
    issue.isOpen as ifc_Is_32_open,
    GROUP_CONCAT(l.LabelObject) as ifc_Labels,
    issue.dateCreated as ifc_Submitted,
    max(crp.crpDateCreated) as ifc_Last_32_comment,
    (
        SELECT count(*) FROM CRPost c
        WHERE c.crpConcerns = issue.Issue
    ) as ifc_NumberOfComments
FROM (
    select distinct fence0.src as src, fence5.tgt as tgt
    from (
        select "SESSION" as src, "sessionAccount" as tgt
        from "SESSION"
        where ("SESSION" is not null) and ("sessionAccount" is not null)
    ) as fence0
    ,
    (
        select "repAccount" as src, "Representative" as tgt
        from "Person"
        where ("Representative" is not null) and ("repAccount" is not null)
    ) as fence1
    ,
    (
        select "Representative" as src, "repOrg" as tgt
        from "Person"
        where ("Representative" is not null) and ("repOrg" is not null)
    ) as fence2
    ,
    (
        select "repOrg" as src, "Representative" as tgt
        from "Person"
        where ("Representative" is not null) and ("repOrg" is not null)
    ) as fence3
    ,
    (
        select "Representative" as src, "repAccount" as tgt
        from "Person"
        where ("Representative" is not null) and ("repAccount" is not null)
    ) as fence4
    ,
    (
        select "submitter" as src, "Issue" as tgt
        from "Issue"
        where ("Issue" is not null) and ("submitter" is not null)
    ) as fence5
    WHERE (fence0.src = '_SRCATOM') 
    AND (
        (fence0.tgt = fence1.src) 
        AND (fence1.tgt = fence2.src) 
        AND (fence2.tgt = fence3.src) 
        AND (fence3.tgt = fence4.src) 
        AND (fence4.tgt = fence5.src)
    )
) AS org
JOIN Issue issue ON org.tgt = issue.Issue
LEFT JOIN CRPost crp ON crp.crpConcerns = issue.Issue
LEFT JOIN issueLabel l ON l.Issue = issue.Issue
LEFT JOIN Account a ON a.Account = issue.submitter
LEFT JOIN Project p ON p.Project = issue.project
GROUP BY issue.Issue