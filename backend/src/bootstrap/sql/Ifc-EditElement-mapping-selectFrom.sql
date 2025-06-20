/* Query part to construct element path */
WITH RECURSIVE path_query (Element, elmName, path, level, messageId) as 
(
  /* The starting list of elements (in this case the message that contains the src element) */ 
  SELECT 
    m.Element, 
    m.elmName, 
    CAST(m.elmName AS CHAR(65535)) as path, 
    0 as level, 
    m.Element 
  FROM elementmapping e_map 
  JOIN messagemapping m_map ON m_map.MessageMapping = e_map.partOfMessageMapping 
  JOIN element m ON m.Element = m_map.targetMessageLocal 
  WHERE e_map.ElementMapping = '_SRCATOM' 
  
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
)
SELECT DISTINCT 
	'_SRCATOM' as src, 
	q.Element as tgt, 
	q.path as view_path 
FROM path_query q;
