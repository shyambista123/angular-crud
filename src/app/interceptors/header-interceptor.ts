import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const reqWithHeader = req.clone({
    setHeaders: {
      'X-New-Header': 'Header value',
      'Authorization': 'Bearer token-body',
      'Content-Type': 'application/json'
    }
  })
  return next(reqWithHeader);
};