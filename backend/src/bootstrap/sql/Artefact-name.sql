/* Optimized query for ViewSegment Artefact/name */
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
    a.Artefact AS src,
    CONCAT_WS('', 'Element: ', e.path, ' (v', ev.versionId, ')') AS tgt,
    'Element' AS view_resourceType,
    e.Element AS view_resource
FROM path_query AS e
JOIN artefact a ON a.aboutElement = e.Element
JOIN specversion ev ON ev.rootNode = e.messageId
WHERE a.Artefact = '_SRCATOM'

-- Specification
UNION SELECT DISTINCT
    a.Artefact AS src,
    CONCAT('Specification: ', spec.specName) AS tgt,
    'Specification' AS view_resourceType,
    spec.Specification AS view_resource
FROM specification spec
JOIN artefact a ON spec.Specification = a.aboutSpecification
WHERE a.Artefact = '_SRCATOM'

-- SpecVersion
UNION SELECT DISTINCT
    a.Artefact AS src,
    CONCAT_WS('', 'Spec version: ', specvspec.specName, ' v', specv.versionId) AS tgt,
    'SpecVersion' AS view_resourceType,
    specv.SpecVersion AS view_resource
FROM specversion specv
JOIN specification specvspec ON specv.isVersionOf = specvspec.Specification
JOIN artefact a ON specv.SpecVersion = a.aboutSpecVersion
WHERE a.Artefact = '_SRCATOM'

-- Codelist
UNION SELECT DISTINCT
    a.Artefact AS src,
    CONCAT('Codelist: ', cl.clName) AS tgt,
    'Codelist' AS view_resourceType,
    cl.Codelist AS view_resource
FROM codelist cl
JOIN artefact a ON cl.Codelist = a.aboutCodelist
WHERE a.Artefact = '_SRCATOM'

-- SkosConcept
UNION SELECT DISTINCT
    a.Artefact AS src,
    CONCAT('Skos concept: ', skos.skosPrefLabel) AS tgt,
    'SkosConcept' AS view_resourceType,
    skos.SkosConcept AS view_resource
FROM skosconcept skos
JOIN artefact a ON skos.SkosConcept = a.aboutSkosConcept
WHERE a.Artefact = '_SRCATOM'
;