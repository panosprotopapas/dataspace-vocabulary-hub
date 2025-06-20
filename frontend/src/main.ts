/// <reference types="@angular/localize" />

import { importProvidersFrom } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
} from '@angular/router';

import { ConfirmationService, MessageService } from 'primeng/api';
import { HIGHLIGHT_OPTIONS } from 'ngx-highlightjs';

import { AppComponent } from './app/app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { SthTitleStrategy } from './app/shared_sth/sth-title-strategy';
import { routes } from './app/routes';
import { ProjectModule } from './app/generated/project.module';
import { authInterceptor } from './app/shared_sth/http-interceptors/auth-interceptor';
import { errorMessageInterceptor } from './app/shared_sth/http-interceptors/error-message-interceptor';
import { apiRequestInterceptor } from './app/shared_sth/http-interceptors/api-request-interceptor';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(ProjectModule),
    {
      provide: TitleStrategy,
      useClass: SthTitleStrategy,
    },
    {
      provide: HIGHLIGHT_OPTIONS,
      useValue: {
        coreLibraryLoader: () => import('highlight.js/lib/core'),
        languages: {
          xml: () => import('highlight.js/lib/languages/xml'),
          json: () => import('highlight.js/lib/languages/json'),
          yaml: () => import('highlight.js/lib/languages/yaml'),
        },
      },
    },
    { provide: MessageService, useClass: MessageService },
    { provide: ConfirmationService, useClass: ConfirmationService },
    provideHttpClient(
      withInterceptors([
        apiRequestInterceptor,
        authInterceptor,
        errorMessageInterceptor,
      ]),
    ),
    provideAnimations(),
    provideRouter(routes, withComponentInputBinding()),
  ],
}).catch((err) => console.error(err));
