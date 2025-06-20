/* Optimized allAtomsQuery for Artefact (view: Artefact) */
WITH RECURSIVE path_query (Element, elmName, path, level, messageId) as
(
    /* The starting list of elements (in this case the message that contains the src element) */
    SELECT
        m.Element,
        m.elmName,
        CAST(m.elmName AS CHAR(65535)) as path,
        0 as level,
        m.Element
    FROM element as m /* m for message */
    WHERE m.Message IS NOT NULL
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
-- Element
SELECT DISTINCT
    a.Artefact AS atomId,
    CONCAT_WS('', 'Element: ', e.path, ' (v', ev.versionId, ')') AS view_name,
    'Element' AS view_resourceType,
    e.Element AS view_resource
FROM path_query AS e
JOIN artefact a ON a.aboutElement = e.Element
JOIN specversion ev ON ev.rootNode = e.messageId
-- HAVING view_name IS NOT NULL

-- Specification
UNION SELECT DISTINCT
    a.Artefact AS atomId,
    CONCAT('Specification: ', spec.specName) AS view_name,
    'Specification' AS view_resourceType,
    spec.Specification AS view_resource
FROM specification spec
JOIN artefact a ON spec.Specification = a.aboutSpecification
-- HAVING view_name IS NOT NULL

-- SpecVersion
UNION SELECT DISTINCT
    a.Artefact AS atomId,
    CONCAT_WS('', 'Spec version: ', specvspec.specName, ' v', specv.versionId) AS view_name,
    'SpecVersion' AS view_resourceType,
    specv.SpecVersion AS view_resource
FROM specversion specv
JOIN specification specvspec ON specv.isVersionOf = specvspec.Specification
JOIN artefact a ON specv.SpecVersion = a.aboutSpecVersion
-- HAVING view_name IS NOT NULL

-- Codelist
UNION SELECT DISTINCT
    a.Artefact AS atomId,
    CONCAT('Codelist: ', cl.clName) AS view_name,
    'Codelist' AS view_resourceType,
    cl.Codelist AS view_resource
FROM codelist cl
JOIN artefact a ON cl.Codelist = a.aboutCodelist
-- HAVING view_name IS NOT NULL

-- SkosConcept
UNION SELECT DISTINCT
    a.Artefact AS atomId,
    CONCAT('Skos concept: ', skos.skosPrefLabel) AS view_name,
    'SkosConcept' AS view_resourceType,
    skos.SkosConcept AS view_resource
FROM skosconcept skos
JOIN artefact a ON skos.SkosConcept = a.aboutSkosConcept
-- HAVING view_name IS NOT NULL
;