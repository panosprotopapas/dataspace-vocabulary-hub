export type OAuthlogin = {
  identityProviders: IdentityProvider[];
  notifications: Notifications;
};

type IdentityProvider = {
  name: string;
  loginUrl: string;
  logo: string;
};

type Notifications = {
  errors: any[];
  warnings: any[];
  infos: any[];
  successes: any[];
  invariants: any[];
  signals: any[];
};
