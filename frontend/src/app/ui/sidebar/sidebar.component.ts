import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NavMenuComponent } from './nav-menu/nav-menu.component';
import { AccountAndSettingsComponent } from './account-and-settings/account-and-settings.component';
import { LocaleSwitcherComponent } from './locale-switcher/locale-switcher.component';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    NavMenuComponent,
    AccountAndSettingsComponent,
    LocaleSwitcherComponent,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  host: {
    '[class.sidebar-open]': 'open',
    '[class.sidebar-closed]': '!open',
  },
})
export class SidebarComponent {
  configVars = environment.variables;
  open = false;

  closeMenu(): void {
    this.open = false;
  }
}
