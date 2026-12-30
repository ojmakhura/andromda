import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { environment } from '@env/environment';
import { AppEnvStore } from '@app/store/app-env.state';

export const apiPrefixInterceptor: HttpInterceptorFn = (req, next) => {

  // Only REST calls ('/path') get the API prefix. Absolute URLs and relative
  // assets such as 'i18n/en.json' or 'env.json' are passed through untouched.
  if (!req.url.startsWith('/') || req.url.startsWith('//')) {
    return next(req);
  }

  // The runtime env.json wins over the compile time environment
  const apiUrl = inject(AppEnvStore).env().apiUrl || environment.apiUrl;

  return next(req.clone({ url: apiUrl + req.url }));
};
