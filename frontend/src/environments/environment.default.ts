import { Environment } from './environment.type';

export const defaultEnvironment: Environment = {
  environmentName: null,
  variables: {
    introText: `# Create data sharing standards together
Systems need to use a common data model to communicate smoothly. Semantic Treehouse helps you and your community to agree on, define and improve these models.
<br/>
[Learn more](https://www.semantic-treehouse.nl/docs)`,
    headerImgPath: 'assets/images/logo-header.svg',
  },
  additionalMenuItems: [],
  availableLocales: [],
};
