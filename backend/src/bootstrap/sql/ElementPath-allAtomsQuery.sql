/* allAtomsQuery for Element (view: ElementPath)
 * This query used Recursive Common Table Expressions (see: https://mariadb.com/kb/en/library/recursive-common-table-expressions-overview/)
 * queries all elements top to bottom, starting with the messages
 */
WITH RECURSIVE path_query (Element, elmName, path, level, messageId) as 
(
  /* The starting list of elements (in this case the message that contains the src element) */ 
  SELECT 
    m.Element, 
    m.elmName, 
    CONCAT(IF(ns.nsAbbr IS NOT NULL, CONCAT(ns.nsAbbr, ':'), ''), m.elmName) as path, 
    0 as level, 
    m.Element 
  FROM element as m /* m for message */
  LEFT JOIN namespace as ns ON (m.elmNamespace = ns.nsURI AND m.Element = ns.nsMessage) 
  WHERE m.Message IS NOT NULL 
  /* Union with it's sub elements recursively */ 
  UNION ALL 
    SELECT 
        e.Element, 
        e.elmName, 
        CONCAT(
            parent.path, 
            /* Don't add namespace prefix for attributes */ 
            IF(e.elmIsAttribute IS NOT NULL, ' / ', CONCAT(
                ' / ', 
                IF(ns.nsAbbr IS NOT NULL, CONCAT(ns.nsAbbr, ':'), '') 
                )), 
            e.elmName), 
        parent.level + 1, 
        parent.messageId
    FROM path_query as parent 
    JOIN element as e ON parent.Element = e.elmIsSubOf 
    LEFT JOIN namespace as ns ON (e.elmNamespace = ns.nsURI AND e.elmIsPartOf = ns.nsMessage) 
    WHERE e.elmIsVisible IS NOT NULL 
) 
SELECT q.Element as atomId, q.path as view_path, q.level, CONCAT('v', v.versionId) as version 
FROM path_query q 
LEFT JOIN specversion v ON v.rootNode = q.messageId 
ORDER BY view_path;
