/*
 * ViewSegment expression for: ElementPathWithoutNs/path
 * This query used Recursive Common Table Expressions (see: https://mariadb.com/kb/en/library/recursive-common-table-expressions-overview/)
 */
WITH RECURSIVE path_query (Element, elmName, path, level, messageId) as 
(
  /* The starting list of elements (in this case the message that contains the src element) */ 
  SELECT 
    m.Element, 
    m.elmName, 
    CAST(m.elmName AS CHAR(65535)) as path, 
    0 as level, 
    m.Element 
  FROM element as s /* s for source element */ 
  JOIN element as m ON s.elmIsPartOf = m.Element /* m for message */ 
  WHERE s.Element = '_SRCATOM' 
  /* Union with it's sub elements recursively */ 
  UNION ALL 
    SELECT 
        e.Element, 
        e.elmName, 
        CONCAT(parent.path, '/', e.elmName), 
        parent.level + 1, 
        parent.messageId 
    FROM path_query as parent 
    JOIN element as e ON parent.Element = e.elmIsSubOf 
    WHERE e.elmIsVisible IS NOT NULL 
) 
SELECT q.Element as src, q.path as tgt, q.level, CONCAT('v', v.versionId) as version 
FROM path_query q 
LEFT JOIN specversion v ON v.rootNode = q.messageId 
WHERE q.Element = '_SRCATOM'; /* filter out all other elements */
