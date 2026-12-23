import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { apiRequestInterceptor } from './shared/data-access/interceptors/api-request.interceptor';
import { provideClientHydration } from '@angular/platform-browser';
import { environment } from '../environments/environment';
import { ONBOARDING_API } from './domains/onboarding/data-access/api/onboarding.api';
import { OnboardingService } from './domains/onboarding/data-access/api/onboarding.service';
import { MockOnboardingService } from './domains/onboarding/data-access/api/mock-onboarding.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([apiRequestInterceptor])),
    provideStore(),
    provideClientHydration(),
    {
      provide: ONBOARDING_API,
      useClass: environment.mockOnboardingApi ? MockOnboardingService : OnboardingService,
    },
  ],
};
