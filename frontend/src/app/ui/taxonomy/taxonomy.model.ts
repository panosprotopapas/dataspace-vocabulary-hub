export type TaxonomytreeInterface = {
  versionId: string;
  concepts: Concept[];
  taxonomy: Taxonomy;
  topLevelConcepts: string[];
};

type Concept = {
  id: string;
  localName: string;
  label: string;
  broader: string[];
  seqNr: number | null;
};

type Project = {
  id: string;
  name: string;
};

type Taxonomy = {
  techId: string;
  id: string;
  name: string;
  project: Project;
};
