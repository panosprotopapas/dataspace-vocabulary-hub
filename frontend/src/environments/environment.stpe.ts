import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'STPE',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Standaardisatie platform e-facturatie
Het Standaardisatieplatform e-facturatie (STPE) bestaat om de toepassing en adoptie van de Europese Norm voor e-factureren (de EN1693) in Nederland te faciliteren.
Daartoe beheert zij de Nederlandse Core Invoice Usage Specification (NLCIUS) en ondersteunt dienstverleners, sectorvertegenwoordigers en
brancheverenigingen bij de implementatie en het gebruik ervan in Nederland. Ook verzorgt het STPE de Nederlandse inbreng bij de doorontwikkeling
van de EN16931 en bij andere inkoop-gerelateerde Europese normen.
`,
    headerImgPath: 'assets/images/logo-header-white.svg',
  },
  additionalMenuItems: [
    {
      label: 'STPE website',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://stpe.nl/',
    },
  ],
  availableLocales: [
    // {
    //   locale: 'nl',
    //   label: 'NL',
    //   baseHref: '/nl/',
    // },
    {
      locale: 'en',
      label: 'EN',
      baseHref: '/',
    },
  ],
};
