import { EvalidatormessagesInterface } from 'src/app/generated/evalidatormessages/evalidatormessages.interface';

export type EvalidatorInfo = {
  projects: EvalidatormessagesInterface;
  maxUploadSize: string;
};

export type Project = EvalidatorInfo['projects'][0];
export type Specification = Project['specifications'][0];
export type Version = Specification['versions'][0];
export type SyntaxBinding = Version['syntaxBindings'][0];
export type Example = SyntaxBinding['examples'][0];

export type ValidatorSelection = {
  project?: Project;
  spec?: Specification;
  version?: Version;
  syntax?: SyntaxBinding;
};

export type ValidationRequest = {
  syntax: SyntaxBinding;
  messageTovalidate: string;
};

export type ValidationResult = ValidatorResponse & {
  validationRequest: ValidationRequest;
};

export type ValidatorResponse = {
  syntax_valid: boolean;
  schema_valid: boolean | null;
  business_rules_valid: boolean | null;
  syntax_errors: {
    error: SchemaIssue[];
    warning: SchemaIssue[];
  };
  schema_errors: {
    error: SchemaIssue[];
    warning: SchemaIssue[];
  };
  business_rules_report: {
    error: RuleIssue[];
    warning: RuleIssue[];
    notice: RuleIssue[];
    info: RuleIssue[];
    debug: RuleIssue[];
  };
  svrl_reports: string[];
  original_request: string;
};

export type SchemaIssue = {
  level: number | null;
  code: number | null;
  column: number | null;
  message: string | null;
  line: number | null;
  lineText: string | null;
};

export type RuleIssue = {
  ruleId: string | null;
  fpi?: string | null;
  context: string | null;
  count: number;
  violations: Violation[];
};

type Violation = {
  fpi: string | null;
  flag: string;
  location: string | null;
  test: string;
  message: string;
  xml: string;
  lineNr: number;
  see: string | null;
};
