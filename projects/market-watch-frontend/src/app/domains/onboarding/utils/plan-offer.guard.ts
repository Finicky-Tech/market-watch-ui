import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../../auth/data-access/store/auth.store';
import { environment } from '../../../../environments/environment';
import { PlanOfferSession } from './plan-offer-session';

export const planOfferGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authStore = inject(AuthStore);
  const planOfferSession = inject(PlanOfferSession);
  const isPending = planOfferSession.consume();

  if (environment.subscriptionsEnabled && authStore.isAuthenticated() && isPending) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};
