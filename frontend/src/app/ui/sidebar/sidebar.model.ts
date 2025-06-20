export type MenuItem = {
  icon?: string;
  label: string;
  routerLink?: string[];
  activeForLinks?: (string[] | RegExp)[];
  url?: string;
  target?: '_blank';
  children?: MenuItem[];
  cssClass?: string;
};
