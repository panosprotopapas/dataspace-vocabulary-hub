export type TreeviewTreeInterface = TreeviewTree[];

type Namespace = {
  prefix: string;
  uri: string;
};

type MsgInfo = {
  project: string;
  modelName: string;
  versionId: string;
  messageModelVersion: string;
  locked: boolean;
  previous?: any;
  next: string[];
  namespaces: Namespace[];
  modelId: string;
  usesDefinitionsFrom: Array<{
    id: string;
    versionId: string;
    isVersionOf: {
      id: string;
      specName: string;
    };
  }>;
};

type TreeviewTree = {
  id: string;
  min: string;
  max: string;
  ns: string;
  propertyUri: string;
  classUri: string;
  name: string;
  label: string;
  seqNr: number;
  attr: boolean;
  isRef: boolean;
  refTo?: any;
  gdprFlag: boolean;
  numOpenIssues: number;
  numOpenDiscussionPosts: number;
  locked: boolean;
  parent: string;
  mapping: string[];
  visible: boolean;
  labels: [string] | [];
  msgInfo?: MsgInfo;
};

export type UpdateTreeInterface = {
  children: ElementChild[];
};

// This type is part of the UpdateTree interface as defined in Ampersand model
export type ElementChild = {
  id: string;
  name: string;
  label: string;
  definition: string;
  ns: string;
  propertyUri: string;
  classUri: string;
  baseDatatypeUri: string;
  min: string;
  max: string;
  seqNr: number;
  isAttribute: boolean;
  visible: boolean;
  businessRule: string[];
  restriction: any[];
  codelist: any[];
  allowedValue: any[];
  fixedValue?: any;
  minInclusive?: any;
  maxInclusive?: any;
  minExclusive?: any;
  maxExclusive?: any;
  totalDigits?: any;
  fractionDigits?: any;
  minLength?: any;
  maxLength?: any;
  exactLength?: any;
  textPattern?: any;
  exampleValue: any[];
  note: string[];
  gdprFlag: boolean;
  gdprNote?: any;
};
