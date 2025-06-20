import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'SUTC',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Digitaal data uitwisselen in de logistiek
SUTC helpt bedrijven in de logistiek, actief in goederenvervoer, om veilig, efficiënt en papierloos data te delen met behulp van open ICT standaarden.
</br></br>
In deze online omgeving worden meerdere [SUTC standaarden](https://www.sutc.nl/standaarden) gepubliceerd en beheerd, waaronder EBA, STOSAG en de TLN Transportopdracht.
`,
    headerImgPath: 'assets/images/logo-header-white.svg',
  },
  additionalMenuItems: [
    {
      label: 'SUTC website',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://www.sutc.nl/',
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
