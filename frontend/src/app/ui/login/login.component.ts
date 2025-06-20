import { Component, isDevMode, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { serviceOrigin } from 'src/app/shared_sth/globals';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { OAuthlogin } from './login.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, InputTextModule, FormsModule, ButtonModule],
})
export class LoginComponent implements OnInit {
  serviceOrigin = serviceOrigin;
  providers: OAuthlogin['identityProviders'];
  isDevMode = isDevMode();
  devAccountId = localStorage.getItem('dev-login-account-id') ?? '';

  constructor(
    private http: HttpClient,
    private backendExtra: BackendExtraService,
    private router: Router,
    private auth: AuthService,
  ) {}

  ngOnInit(): void {
    // TODO if logged in redirect

    this.backendExtra.getOauthlogin().subscribe((data) => {
      this.providers = data.identityProviders;
    });
  }

  devLogin() {
    this.http.get(`admin/test/login/${this.devAccountId}`).subscribe(() => {
      localStorage.setItem('dev-login-account-id', this.devAccountId);

      this.auth.refresh();

      this.router.navigateByUrl('/');
    });
  }
}
