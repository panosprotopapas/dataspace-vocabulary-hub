import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';
import { PrimeIcons } from 'primeng/api';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'SCSN',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Beheeromgeving SCSN datastandaard
Smart Connected Supplier Network (SCSN) is een datastandaard die het uitwisselen van informatie in de toeleverketen efficiënter maakt, waardoor bedrijven makkelijker, sneller en betrouwbaarder data kunnen delen.
`,
  },
  additionalMenuItems: [
    {
      label: 'SCSN website',
      icon: PrimeIcons.EXTERNAL_LINK,
      url: 'https://smart-connected.nl',
    },
    {
      label: 'SCSN docs (gitbook)',
      icon: PrimeIcons.EXTERNAL_LINK,
      url: 'https://smart-connected-supplier-network.gitbook.io/',
    },
    {
      label: 'Contact',
      icon: PrimeIcons.EXTERNAL_LINK,
      url: 'https://smart-connected.nl/contact',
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
