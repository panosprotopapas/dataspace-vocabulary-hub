import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'NEN',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# NEN platform voor datamodel normen
Hieronder ziet u de normen waar u toegang tot heeft. Klik bij de betreffende norm op **“Boomweergave”** om direct naar de inhoudelijke norm te gaan.<br/><br/>
U kunt **wijzigingsvoorstellen** doen door op een onderdeel van de norm op te klikken en onderaan bij issues op “+ Nieuw” te klikken.<br/><br/>
Voor **veelgestelde vragen** en het beheren van uw **abonnement**, klik in de linkerkolom op  “Mijn abonnement”`,
  },
  additionalMenuItems: [
    {
      label: 'Mijn abonnement',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://nen2767-4.nl/',
    },
  ],
  availableLocales: [
    {
      locale: 'nl',
      label: 'NL',
      baseHref: '/',
    },
    {
      locale: 'en',
      label: 'EN',
      baseHref: '/en/',
    },
  ],
};
