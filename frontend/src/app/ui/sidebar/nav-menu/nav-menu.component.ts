import { Component, inject, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MenuItem } from '../sidebar.model';
import { menuItemsFactory } from '../menu-items.factory';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';

@Component({
  selector: 'app-nav-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  templateUrl: './nav-menu.component.html',
  styleUrl: './nav-menu.component.scss',
})
export class NavMenuComponent implements OnInit {
  private authService = inject(AuthService);

  menuItems: MenuItem[][] = [];

  ngOnInit(): void {
    this.menuItems = menuItemsFactory(this.authService);

    /* Rebuild menu when account data is loaded */
    this.authService.refreshDone$.subscribe(() => {
      this.menuItems = menuItemsFactory(this.authService);
    });
  }
}
