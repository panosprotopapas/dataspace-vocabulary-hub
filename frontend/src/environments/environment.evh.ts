import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'Energy Vocabulary Hub',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Energy Vocabulary Hub
This vocabulary hub is the place where you can publish and view data models for the energy domain as used in among others EU innovation projects Enershare and BD4NRG.
</br></br>
If you would like your project to join and benefit from this initiative, feel free to contact us.
</br>
![Logo BD4NRG](/assets/images/bd4nrg-logo.jpg)
![Logo ENERSHARE](/assets/images/enershare-black.png)
![Logo HedgeIoT](/assets/images/hedgeiot.svg)
![Logo EU](/assets/images/cofunded_by_eu.png)
`,
  },
  additionalMenuItems: [
    {
      label: 'ENERSHARE project',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://enershare.eu/',
    },
    {
      label: 'BD4NRG project',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://bd4nrg.eu/',
    },
    {
      label: 'Contact us',
      icon: 'pi pi-fw pi-external-link',
      url: 'mailto:wouter.vandenberg@tno.nl',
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
