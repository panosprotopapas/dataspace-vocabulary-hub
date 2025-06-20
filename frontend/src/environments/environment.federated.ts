import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'FEDeRATED',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# FEDeRATED service registry
A service registry supports organizations with discoverability at business service level, and its data sharing capabilities.
The data structure of a service registry is specified by the data sharing ontology. The service registry can be applied in two ways:
1. **Design** - to specify business activities and their choreographies with multimodal ontology. Industry associations, communities, supply chain stakeholders can do design.
2. **Configure** - to specify an organizational profile by searching and selecting those parts of a design that are relevant to an organization, to specify business services, and to select the various lower layer protocols it supports (including endpoints).
`,
    headerImgPath: 'assets/images/logo-header-inverted.png',
  },
};
