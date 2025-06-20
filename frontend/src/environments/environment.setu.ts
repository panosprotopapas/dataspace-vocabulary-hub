import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'SETU',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# SETU
Welkom in de SETU beheeromgeving.
In deze omgeving worden de SETU-standaarden gepubliceerd en beheerd. U vindt hier de verschillende [SETU-standaarden](/specifications) met bijbehorende documentatie, datamodellen, elementen, schema's, processen en [codelijsten](/codelists).
</br></br>
In de [validator](/validator) (login vereist) kunt u voorbeeldberichten en uw eigen implementaties valideren. Daarnaast gebruikt de SETU-community deze beheeromgeving voor de doorontwikkeling van de SETU-standaarden, o.a. voor het afhandelen van [wijzigingsverzoeken](/issues) en het beheer van [werkgroepen](/groups).
`,
  },
  additionalMenuItems: [
    {
      label: 'SETU website',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://www.setu.nl/',
    },
    {
      label: 'SETU docs',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://standard.setu.nl/docs',
    },
    {
      label: 'Support desk',
      icon: 'pi pi-fw pi-question',
      url: 'mailto:helpdesk@setu.nl',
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
