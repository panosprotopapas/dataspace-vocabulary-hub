-- Root element syntax bindings --> MessageMapping
INSERT INTO messagemapping
    ("MessageMapping", "mappingFor", "targetMessageLocal")
    (
        SELECT
            CONCAT('MessageMapping_', UUID()),
            b.SrcElement,
            b.TgtElement
        FROM elmsyntaxbinding b
        JOIN element e ON b.SrcElement = e.Element
        WHERE e.Message IS NOT NULL
    );

-- For every elmSyntaxBinding --> ElementMapping
INSERT INTO elementmapping
    ("ElementMapping", "partOfMessageMapping", "srcOfMapping", "tgtOfMappingLocal")
    (
        SELECT 
            CONCAT('ElementMapping_', UUID()),
            m.MessageMapping,
            b.SrcElement,
            b.TgtElement
        FROM elmsyntaxbinding b
        JOIN element src ON b.SrcElement = src.Element
        JOIN element tgt ON b.TgtElement = tgt.Element
        JOIN messagemapping m ON src.elmIsPartOf = m.mappingFor
        WHERE m.targetMessageLocal = tgt.elmIsPartOf
    );
