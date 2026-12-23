import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { OnboardingSnapshot } from '../api/onboarding.api';
import { initialOnboardingState, OnboardingState } from './onboarding-state';
import { resolveOnboardingStep } from '../../utils/onboarding-next-step';

export const OnboardingStore = signalStore(
  { providedIn: 'root' },
  withState(initialOnboardingState),
  withComputed(({ snapshot }) => ({
    nextStep: computed(() => resolveOnboardingStep(snapshot())),
  })),
  withMethods((store) => ({
    setSignupEmail(signupEmail: string): void {
      patchState(store, { signupEmail });
    },
    setSession(userId: string, snapshot: OnboardingSnapshot): void {
      patchState(store, { userId, snapshot });
    },
    setSnapshot(snapshot: OnboardingSnapshot): void {
      patchState(store, { snapshot, userId: snapshot.id });
    },
    reset(): void {
      patchState(store, initialOnboardingState as OnboardingState);
    },
  })),
);
