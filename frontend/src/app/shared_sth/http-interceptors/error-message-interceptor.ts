import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

import { MessageService } from 'primeng/api';

export const DONT_DISPLAY_ERROR_HEADER = 'x_dont_display_error';

const defaultErrorMessages: Record<number, string> = {
  403: $localize`Forbidden. Check that you have the right roles to do this.`,
};

export function errorMessageInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const messageService = inject(MessageService);
  return next(req).pipe(
    catchError((error) => {
      if (!req.headers.get(DONT_DISPLAY_ERROR_HEADER)) {
        messageService.clear();

        messageService.add({
          severity: 'error',
          summary: `HTTP error ${error.status}`,
          detail: error.error?.msg ?? defaultErrorMessages[error.status],
          sticky: true,
        });
      }

      return throwError(() => error);
    }),
  );
}
