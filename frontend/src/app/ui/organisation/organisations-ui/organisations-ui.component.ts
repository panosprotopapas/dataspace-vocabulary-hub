import { Component } from '@angular/core';
import { ProjectModule } from '../../../generated/project.module';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { v4 as uuidv4 } from 'uuid';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';

/**
 * Override and embed generated UI, to add a "create" button.
 * This is why this has the '-ui' postfix.
 */
@Component({
  selector: 'app-organisations-ui',
  standalone: true,
  imports: [ProjectModule, ButtonModule],
  templateUrl: './organisations-ui.component.html',
  styleUrl: './organisations-ui.component.scss',
})
export class OrganisationsUiComponent {
  constructor(
    private router: Router,
    public auth: AuthService,
  ) {}

  createOrganization() {
    const id = `Organization_${uuidv4()}`;
    this.router.navigate(['/new-edit-organization', id]);
  }
}
