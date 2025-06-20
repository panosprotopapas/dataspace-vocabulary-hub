import { environment } from 'src/environments/environment';
import { MenuItem } from './sidebar.model';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';

const ifAccessible = (
  interfaceName: string,
  menuItem: MenuItem,
  authService: AuthService,
): MenuItem[] => {
  if (authService.isAccessible(interfaceName)) {
    return [menuItem];
  } else {
    return [];
  }
};

export const menuItemsFactory = (authService: AuthService): MenuItem[][] => {
  // Menu items about specs
  return [
    [
      {
        label: $localize`Specifications`,
        cssClass: 'main-menu-item-specifications',
        routerLink: ['/specifications'],
        icon: 'pi pi-fw pi-share-alt',
      },
      {
        label: $localize`Codelists`,
        cssClass: 'main-menu-item-codelists',
        routerLink: ['/codelists'],
        icon: 'pi pi-fw pi-list',
      },
      {
        label: $localize`Validator`,
        cssClass: 'main-menu-item-validator',
        routerLink: ['/validator'],
        activeForLinks: [/^\/validator\/.*/],
        icon: 'pi pi-fw pi-verified',
      },
    ],

    // Social menu items
    [
      {
        label: $localize`Issues`,
        cssClass: 'main-menu-item-issues',
        routerLink: ['/issues'],
        icon: 'pi pi-fw pi-comments',
      },
      {
        label: $localize`Groups`,
        cssClass: 'main-menu-item-groups',
        routerLink: ['/groups'],
        icon: 'pi pi-fw pi-users',
        activeForLinks: [/^\/group\/.*/, /^\/edit-group\/.*/],
      },
      ...ifAccessible(
        'People',
        {
          label: $localize`People`,
          cssClass: 'main-menu-item-people',
          routerLink: ['/people'],
          icon: 'pi pi-fw pi-user',
        },
        authService,
      ),
      ...ifAccessible(
        'Organizations',
        {
          label: $localize`Organizations`,
          cssClass: 'main-menu-item-organizations',
          routerLink: ['/organizations'],
          icon: 'pi pi-fw pi-building',
        },
        authService,
      ),
      ...ifAccessible(
        'Accounts',
        {
          label: $localize`Accounts`,
          cssClass: 'main-menu-item-accounts',
          routerLink: ['/accounts'],
          icon: 'pi pi-fw pi-user-edit',
        },
        authService,
      ),
    ],

    // System management items
    [
      ...ifAccessible(
        'Business_32_rules',
        {
          label: $localize`Business rules`,
          cssClass: 'main-menu-item-business-rules',
          routerLink: ['/business-rules'],
          icon: 'pi pi-fw pi-list',
        },
        authService,
      ),
      ...ifAccessible(
        'List_32_all_32_message_32_mappings',
        {
          label: $localize`Message mappings`,
          cssClass: 'main-menu-item-message-mappings',
          routerLink: ['/list-all-message-mappings'],
          icon: 'pi pi-fw pi-list',
        },
        authService,
      ),
      ...ifAccessible(
        'List_32_all_32_uploads',
        {
          label: $localize`Uploads`,
          cssClass: 'main-menu-item-uploads',
          routerLink: ['/list-all-uploads'],
          icon: 'pi pi-fw pi-upload',
        },
        authService,
      ),
    ],

    [...environment.additionalMenuItems],
  ];
};
