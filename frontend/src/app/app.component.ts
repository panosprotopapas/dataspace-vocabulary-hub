import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import {
  ActivationStart,
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { Title } from '@angular/platform-browser';
import { delay } from 'rxjs';

import { gtag } from './util/gtag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { AutoLoginRestoreUrlService } from './shared_sth/auth/auto-login-restore-url.service';
import { FooterComponent } from './ui/footer/footer.component';
import { SidebarComponent } from './ui/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    NgClass,
    RouterOutlet,
    ToastModule,
    ConfirmDialogModule,
    FooterComponent,
    SidebarComponent,
  ],
})
export class AppComponent implements OnInit {
  private router = inject(Router);
  private titleService = inject(Title);
  private urlRestorer = inject(AutoLoginRestoreUrlService);
  private destroyRef = inject(DestroyRef);

  smallContentPadding = false;
  showFooter = true;

  private previousUrl: string | undefined;
  private currentUrl: string | undefined;

  ngOnInit(): void {
    const subscription = this.router.events
      .pipe(
        delay(0), // this delay is here to allow for TileStrategy to update the title first. Otherwise the previous/old title is used
      )
      .subscribe((event) => {
        /**
         * Make styling changes in the global layout based on data set in the routing
         */
        if (event instanceof ActivationStart) {
          // No footer
          this.showFooter = event.snapshot.data['showFooter'] !== false;

          // Small padding around content
          this.smallContentPadding =
            event.snapshot.data['contentPadding'] === 'small';
        }

        /**
         * Save previous url when navigating to /login
         */
        if (event instanceof NavigationEnd) {
          this.previousUrl = this.currentUrl;
          this.currentUrl = event.url;

          if (this.currentUrl == '/login' && this.previousUrl) {
            this.urlRestorer.saveUrlOnLogin(this.previousUrl);
          }
        }

        /**
         * Send navigations to google analytics as pageviews
         */
        if (event instanceof NavigationEnd) {
          gtag({
            event: 'page_view',
            page_title: this.titleService.getTitle(),
            page_location: document.location.href,
            page_path: event.urlAfterRedirects,
          });
        }
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
