SELECT 
    DISTINCT src.Element as src,
    e.Element as tgt, 
    e.Element as ifc_id, 
    e.elmMultMin as ifc_min, 
    e.elmMultMax as ifc_max, 
    e.elmNamespace as ifc_ns, 
    e.elmPropertyUri as ifc_propertyUri, 
    e.elmClassUri as ifc_classUri, 
    e.elmName as ifc_name, 
    e.elmLabel as ifc_label, 
    e.elmSeqNr as ifc_seqNr, 
    e.elmIsAttribute as ifc_attr, 
    e.elmIsRef as ifc_isRef, 
    e.elmRefTo as ifc_refTo, 
    e.elmGDPRFlag as ifc_gdprFlag, 
    e.elmIsLocked as ifc_locked, 
    e.elmIsSubOf as ifc_parent, 
    e.elmIsVisible as ifc_visible, 
    GROUP_CONCAT(l.LabelObject) as ifc_labels, 
    (
        SELECT GROUP_CONCAT(tgtOfMappingLocal)
        FROM elementMapping
        WHERE elementMapping.srcOfMapping = e.Element
    ) as ifc_mapping,
    (
        SELECT count(*) FROM Issue
        JOIN issueAbout ON issueAbout.Issue = Issue.Issue
        JOIN artefact ON issueAbout.Artefact = artefact.Artefact
        WHERE artefact.aboutElement = e.Element
        AND Issue.isOpen IS NOT NULL
    ) as ifc_numOpenIssues,
    (
        SELECT count(*) FROM discussionpost d
        JOIN artefact ON d.dpAbout = artefact.Artefact
        WHERE artefact.aboutElement = e.Element
        AND d.dpClosed IS NULL
    ) as ifc_numOpenDiscussionPosts,
    e.Message as ifc_msgInfo 
FROM element src 
JOIN element m ON src.elmIsPartOf = m.Element 
JOIN element e ON e.elmIsPartOf = m.Element 
LEFT JOIN artefact a ON e.Element = a.aboutElement 
LEFT JOIN artefactLabel l ON a.Artefact = l.Artefact 
WHERE src.Element = '_SRCATOM' 
GROUP BY e.Element;
