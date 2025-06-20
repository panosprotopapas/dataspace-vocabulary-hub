import { Injectable, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';

import { BackendExtraService } from '../services/backend-extra.service';
import { AutoLoginRestoreUrlService } from './auto-login-restore-url.service';
import { SessionRole } from '../../shared/interfacing/navbar.interface';
import { Role } from './auth.model';

/**
 * Service to work with the logged-in user account
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  loggedIn = signal(false);
  roles = signal<SessionRole[]>([]);

  account = signal({
    id: '',
    email: '',
    label: '',
  });

  session = signal({
    id: '',
  });

  sessionVars = signal({
    accessibleInterfaces: [] as string[],
  });

  private refreshDoneSubject: Subject<void> = new Subject<void>();

  get refreshDone$(): Observable<void> {
    return this.refreshDoneSubject.asObservable();
  }

  constructor(
    private backendExtra: BackendExtraService,
    private urlRestorer: AutoLoginRestoreUrlService,
  ) {
    this.refresh();
  }

  refresh(): Promise<void> {
    return new Promise((resolve) => {
      this.backendExtra.getNavbar().subscribe((data) => {
        this.loggedIn.set(data.session.loggedIn);
        this.session.set({ id: data.session.id });
        this.sessionVars.set(data.sessionVars);
        this.roles.set(data.sessionRoles);

        this.account.set({
          id: data.sessionVars.sessionAccount,
          email: data.sessionVars.sessionUserid,
          label: data.sessionVars.accDisplayName,
        });

        if (this.loggedIn()) {
          this.urlRestorer.returnToUrlAfterLogin();
        }

        this.refreshDoneSubject.next();
        resolve();
      });
    });
  }

  isAccessible(interfaceName: string): boolean {
    return this.sessionVars().accessibleInterfaces.includes(interfaceName);
  }

  hasActiveRole(checkRole: Role) {
    return this.roles().some(
      (role: SessionRole) => role.id === checkRole && role.active,
    );
  }

  hasActiveRoleUser(): boolean {
    return this.hasActiveRole(Role.User);
  }

  hasActiveRoleReviewer(): boolean {
    return this.hasActiveRole(Role.Reviewer);
  }

  hasActiveRoleMaintainer(): boolean {
    return this.hasActiveRole(Role.Maintainer);
  }

  hasActiveRoleAccountManager(): boolean {
    return this.hasActiveRole(Role.AccountManager);
  }

  hasActiveRoleAdministrator(): boolean {
    return this.hasActiveRole(Role.Administrator);
  }
}
