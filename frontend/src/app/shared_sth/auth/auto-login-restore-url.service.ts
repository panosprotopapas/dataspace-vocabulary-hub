import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Save / restore url when redirecting to login page because of 401 http response
 */
@Injectable({
  providedIn: 'root',
})
export class AutoLoginRestoreUrlService {
  constructor(private router: Router) {}

  saveUrlOnLogin(previousUrl: string) {
    sessionStorage['url_after_login'] = previousUrl;
  }

  returnToUrlAfterLogin() {
    const url = sessionStorage['url_after_login'];

    if (url) {
      sessionStorage.removeItem('url_after_login');

      this.router.navigateByUrl(url);
    }
  }
}
