import { Environment } from './environment.type';
import { defaultEnvironment } from './environment.default';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'BDI-DIL Vocabulary Hub',
  variables: {
    ...defaultEnvironment.variables,
    headerImgPath: 'assets/images/logo-bdi-white-text-eng-white.png',
  },
  additionalMenuItems: [
    {
      label: 'BDI website',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://bdinetwork.org/',
    },
    {
      label: 'DIL programme',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://datainlogistics.org/',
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
