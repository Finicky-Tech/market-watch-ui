import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { catchError, firstValueFrom, map, of } from 'rxjs';
import { AuthStore } from '../../auth/data-access/store/auth.store';
import { ONBOARDING_API } from '../data-access/api/onboarding.api';
import { OnboardingStore } from '../data-access/store/onboarding-store';
import { onboardingRouteForStep, onboardingStepFromUrl } from './onboarding-routes';
import { resolveOnboardingStep } from './onboarding-next-step';

export const onboardingGuard: CanActivateFn = async (
  _route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const router = inject(Router);
  const authStore = inject(AuthStore);
  const onboardingStore = inject(OnboardingStore);
  const api = inject(ONBOARDING_API);

  if (!authStore.isAuthenticated()) {
    return router.createUrlTree(['/auth/signin']);
  }

  const userId = authStore.user();
  if (!userId) {
    authStore.logout();
    return router.createUrlTree(['/auth/signin']);
  }

  const cachedSnapshot = onboardingStore.snapshot();
  const snapshot =
    cachedSnapshot?.id === userId
      ? cachedSnapshot
      : await firstValueFrom(
          api.getSnapshot(userId).pipe(
            map((response) => response.data),
            catchError(() => of(null)),
          ),
        );

  if (!snapshot) {
    authStore.logout();
    return router.createUrlTree(['/auth/signin']);
  }

  onboardingStore.setSnapshot(snapshot);

  if (snapshot.role !== 'CONTRIBUTOR') {
    return true;
  }

  const nextStep = resolveOnboardingStep(snapshot);
  const isOnboardingUrl = state.url.startsWith('/onboarding');

  if (nextStep === 'complete') {
    if (isOnboardingUrl) {
      return router.createUrlTree(['/dashboard']);
    }
    return true;
  }

  if (nextStep) {
    const expectedRoute = onboardingRouteForStep(nextStep);
    if (!expectedRoute) {
      return router.createUrlTree(['/dashboard']);
    }

    const requestedStep = onboardingStepFromUrl(state.url);
    if (isOnboardingUrl && requestedStep === nextStep) {
      return true;
    }

    return router.createUrlTree([expectedRoute]);
  }

  return true;
};
