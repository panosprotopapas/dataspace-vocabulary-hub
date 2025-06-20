import { HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

export const apiUrl: string = `${document.location.origin}/api/v1`;

export function apiRequestInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const reqWithApiPath = req.clone({
    url: `${apiUrl}/${req.url}`,
  });

  return next(reqWithApiPath);
}
