/* Query part to construct element path */
WITH RECURSIVE path_query (Element, elmName, path, level, messageId) as 
(
  /* The starting list of elements (in this case the message that contains the src element) */ 
  SELECT 
    s.Element, 
    s.elmName, 
    CAST(s.elmName AS CHAR(65535)) as path, 
    0 as level, 
    s.Element 
  FROM element as s /* s for source element */ 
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
)
SELECT DISTINCT e.elmIsPartOf as src, e.Element as tgt, 
    e.elmNamespace as ifc_namespace, 
    e.elmName as ifc_name, 
    e.elmLabel as ifc_label, 
    e.elmIsSubOf as ifc_parent, 
    /** path **/ 
    q.path as ifc_pathWithoutNs, 
    e.elmIsVisible as ifc_isVisible, 
    e.elmDefinition as ifc_definition, 
    e.elmMultMin as ifc_min, 
    e.elmMultMax as ifc_max, 
    e.elmSeqNr as ifc_seqNr, 
    e.elmIsAttribute as ifc_isAttribute, 
    e.elmPropertyUri as ifc_propertyUri, 
    e.elmClassUri as ifc_classUri,
    e.elmBaseDatatypeUri as ifc_baseDatatypeUri,
    e.elmFixedValue as ifc_fixedValue,
    e.elmMinInclusive as ifc_minInclusive,
    e.elmMaxInclusive as ifc_maxInclusive,
    e.elmMinExclusive as ifc_minExclusive,
    e.elmMaxExclusive as ifc_maxExclusive,
    e.elmTotalDigits as ifc_totalDigits,
    e.elmFractionDigits as ifc_fractionDigits,
    e.elmMinLength as ifc_minLength,
    e.elmMaxLength as ifc_maxLength,
    e.elmExactLength as ifc_exactLength,
    e.elmTextPattern as ifc_textPattern
FROM element e 
JOIN path_query q ON q.Element = e.Element
WHERE e.elmIsPartOf = '_SRCATOM';