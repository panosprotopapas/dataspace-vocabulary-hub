import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'Ketenstandaard',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Welkom
Dit is de DICO Beheeromgeving.
In de omgeving vindt u informatie over afspraken, elementen, datamodellen, schema’s, berichten, documentatie, processen en tooling van standaarden die Ketenstandaard beheert voor de Bouw en Techniek sector.
`,
  },
  additionalMenuItems: [
    {
      label: 'Mijn Ketenstandaard',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://mijn.ketenstandaard.nl/',
    },
    {
      label: 'DICO membership',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://ketenstandaard.nl/word-deelnemer/',
    },
    {
      label: 'DICO facts',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://ketenstandaard.nl/dico-facts/',
    },
    {
      label: 'DICO register (GLN)',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://dico-adresregister.ketenstandaard.nl/deelnemers',
    },
    {
      label: 'Eenhedendriehoek',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://eenhedendriehoek.ketenstandaard.nl/',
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
