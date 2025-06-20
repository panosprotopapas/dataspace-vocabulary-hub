import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';

/**
 * If this header is set on a request, this interceptor will just throw on 401,
 * instead of redirecting to /login.
 */
export const DONT_REDIRECT_ON_401_HEADER = 'x_dont_redirect_on_401';

export function authInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const router = inject(Router);
  return next(req).pipe(
    // Redirect to login page if 401 (unauthorized) status code was returned
    catchError((error) => {
      if (error instanceof HttpErrorResponse) {
        if (
          error.status == 401 &&
          !req.headers.get(DONT_REDIRECT_ON_401_HEADER)
        ) {
          console.info(
            'Detected a 401 response code, redirecting to /login...',
          );

          router.navigate(['/login']);
        }
      }

      return throwError(() => error);
    }),
  );
}
