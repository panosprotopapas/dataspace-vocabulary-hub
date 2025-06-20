type Property = {
  uri: string;
  name: string;
  label: string;
  definition: string;
  isAttribute: boolean;
  businessRules: any[];
  restrictions: any[];
  codelists: any[];
  allowedValues: any[];
  fixedValue?: any;
  exampleValues: any[];
  minInclusive?: any;
  maxInclusive?: any;
  minExclusive?: any;
  maxExclusive?: any;
  floatDigits?: any;
  totalDigits?: any;
  minLength?: any;
  maxLength?: any;
  length?: any;
  textPattern?: any;
  notes: any[];
  gdprFlag: boolean;
  gdprNote?: any;
  metadata: any[];
};

export type PropertyWrap = {
  targetClass: string;
  targetSubClasses: TargetSubClass[];
  baseDatatypeUri?: any;
  min: number;
  max: string;
  prio: number;
  visible: boolean;
  deprecated: boolean | null;
  propertyType: 'owl:ObjectProperty' | 'owl:DatatypeProperty' | 'rdf:Property';
  property: Property;

  // UI state:
  loading?: boolean;
  /** Nested classDTO starting from this property. For ontology tree viewer. */
  classDTO?: FitWizardElement;
};

export type TargetSubClass = {
  label: string;
  uri: string;
  deprecated: boolean | null;
  superClasses: string[];
};

export type FitWizardElement = {
  uri: string;
  label: string | null;
  type: string[];
  deprecated: boolean | null;
  subClassOf: FitWizardElement[];
  'properties-out': PropertyWrap[];
  'properties-in': PropertyWrap[];
  comments: string[];
};
