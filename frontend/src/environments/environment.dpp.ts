import { defaultEnvironment } from './environment.default';
import { Environment } from './environment.type';

export const environment: Environment = {
  ...defaultEnvironment,
  environmentName: 'DPP Vocabulary Hub',
  variables: {
    ...defaultEnvironment.variables,
    introText: `# Digital Product Passport Vocabulary Hub
This vocabulary hub is a collaborative platform where you can publish and view data models for the Digital Product Passport ecosystem. The data models available on this platform are used in EU innovation projects such as CIRPASS-2.
</br></br>
![Logo CIRPASS-2](/assets/images/cirpass_logo_sm.png)
![Logo EU](/assets/images/cofunded_by_eu.png)
        `,
  },
  additionalMenuItems: [
    {
      label: 'CIRPASS-2 project',
      icon: 'pi pi-fw pi-external-link',
      url: 'https://cirpass2.eu/',
    },
  ],
};
