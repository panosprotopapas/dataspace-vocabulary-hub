SELECT 
    concept.SkosConcept as id, 
    concept.conceptLocalName as localName, 
    concept.skosPrefLabel as prefLabel, 
    concept.skosDefinition as defintion, 
    concept.conceptSeqNr as seqNr, 
    GROUP_CONCAT(DISTINCT broader.TgtSkosConcept) as broader, 
    GROUP_CONCAT(DISTINCT narrower.TgtSkosConcept) as narrower, 
    GROUP_CONCAT(DISTINCT alt.Label SEPARATOR '__;__') as altLabel, 
    meta.type as meta_type, 
    meta.value as meta_value 
    -- COUNT(*)
FROM skosconcept as concept 
JOIN taxonomyversioncontainsskosconcept as v ON v.SkosConcept = concept.SkosConcept 
LEFT JOIN skosbroader as broader ON concept.SkosConcept = broader.SrcSkosConcept 
LEFT JOIN skosnarrower as narrower ON concept.SkosConcept = narrower.SrcSkosConcept 
LEFT JOIN skosaltlabel as alt ON concept.SkosConcept = alt.SkosConcept 
LEFT JOIN artefact as a ON a.aboutSkosConcept = concept.SkosConcept 
LEFT JOIN metadata as meta ON meta.artefactMetadata = a.Artefact 
WHERE v.TaxonomyVersion = '_VERSIONID' 
GROUP BY concept.SkosConcept, meta.Metadata 
ORDER BY concept.SkosConcept 
