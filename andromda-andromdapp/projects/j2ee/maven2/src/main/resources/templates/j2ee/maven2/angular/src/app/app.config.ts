import {
  ApplicationConfig,
  importProvidersFrom,
  inject,
  provideAppInitializer,
} from '@angular/core';
import {
  provideRouter,
  RouteReuseStrategy,
  withComponentInputBinding,
  withHashLocation,
} from '@angular/router';

import { AppEnvStore } from './store/app-env.state';

import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
  provideHttpClient,
  withFetch,
  withInterceptors,
  withInterceptorsFromDi,
  HttpClient,
} from '@angular/common/http';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { RouteReusableStrategy } from './@core/route-reusable-strategy';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { apiPrefixInterceptor } from './@core/http/api-prefix.interceptor';
import { errorHandlerInterceptor } from './@core/http/error-handler.interceptor';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { catchError, firstValueFrom, Observable, of } from 'rxjs';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app';

export class CustomTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient) {}

  getTranslation(lang: string): Observable<any> {
    // Relative to the base href, so it also works when deployed under a context path
    return this.http.get(`i18n/${lang}.json`).pipe(catchError(() => of({})));
  }
}

export function HttpLoaderFactory(http: HttpClient) {
  return new CustomTranslateLoader(http);
}

function initialiseEnv(env: any) {
  return () => {
    const appEnvStore = inject(AppEnvStore);

    appEnvStore.setEnv(env);

    return firstValueFrom(of(env));
  };
}

export const initialiseApp = async () => {
  const env = await fetch('env.json').then((res) => res.json());
  const appConfig = () => {
    return {
      providers: [
        provideAppInitializer(initialiseEnv(env)),
        provideRouter(routes, withComponentInputBinding(), withHashLocation()),
        provideAnimations(),
        provideHttpClient(
          withFetch(),
          withInterceptorsFromDi(),
          withInterceptors([apiPrefixInterceptor, errorHandlerInterceptor]),
        ),
        importProvidersFrom(
          TranslateModule.forRoot({
            defaultLanguage: 'en',
            loader: {
              provide: TranslateLoader,
              useFactory: HttpLoaderFactory,
              deps: [HttpClient],
            },
          }),
        ),
        {
          provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
          useValue: { appearance: 'outline' },
        },
        {
          provide: RouteReuseStrategy,
          useClass: RouteReusableStrategy,
        },
        // The native adapter formats with Intl using MAT_DATE_LOCALE (en-GB displays DD/MM/YYYY)
        provideNativeDateAdapter(),
        { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
      ],
    } as ApplicationConfig;
  };

  return bootstrapApplication(App, appConfig());
};
