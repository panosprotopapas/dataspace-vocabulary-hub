import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { DropdownComponent } from '../../general/dropdown/dropdown.component';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { type SessionRole } from 'src/app/shared/interfacing/navbar.interface';

@Component({
  selector: 'app-account-and-settings',
  standalone: true,
  imports: [RouterLink, DropdownComponent],
  templateUrl: './account-and-settings.component.html',
  styleUrl: './account-and-settings.component.scss',
})
export class AccountAndSettingsComponent {
  public authService = inject(AuthService);
  private backendExtra = inject(BackendExtraService);
  private router = inject(Router);

  loadingRoleIds: string[] = [];

  async logout() {
    await firstValueFrom(this.backendExtra.oauthlogout());

    await this.authService.refresh();

    this.router.navigateByUrl('/');
  }

  async toggleRole(role: SessionRole) {
    role.active = !role.active;

    this.loadingRoleIds.push(role.id);

    await firstValueFrom(
      this.backendExtra.patchRoles(this.authService.roles()),
    );

    await this.authService.refresh();

    this.loadingRoleIds = this.loadingRoleIds.filter((id) => id != role.id);
  }
}
