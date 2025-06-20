import { MenuItem } from 'src/app/ui/sidebar/sidebar.model';

export type Environment = {
  environmentName: string | null;
  variables: ConfigVariables;
  additionalMenuItems: MenuItem[];
  availableLocales: AvailableLocales[];
};

type ConfigVariables = {
  introText: string;
  headerImgPath: string;
};

/**
 * This lets the frontend know what languages are available, for example for the
 * language switcher.
 *
 * Make sure that this matches the actual languages this environment is built
 * with during the build & deploy step.
 */
type AvailableLocales = {
  locale: string;
  label: string;
  baseHref: string;
};
