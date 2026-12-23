import { OnboardingStep } from '../data-access/store/onboarding-state';

export const ONBOARDING_ROUTE_PATHS: Record<
  Exclude<OnboardingStep, 'complete'>,
  string
> = {
  'review-consent': '/onboarding/review-consent',
  type: '/onboarding/type',
  'student-details': '/onboarding/student-details',
  'home-address': '/onboarding/home-address',
  'profile-details': '/onboarding/profile-details',
};

export function onboardingRouteForStep(step: OnboardingStep | null): string | null {
  if (!step || step === 'complete') {
    return null;
  }
  return ONBOARDING_ROUTE_PATHS[step];
}

export function onboardingStepFromUrl(url: string): OnboardingStep | null {
  if (url.includes('/onboarding/review-consent')) {
    return 'review-consent';
  }
  if (url.includes('/onboarding/student-details')) {
    return 'student-details';
  }
  if (url.includes('/onboarding/home-address')) {
    return 'home-address';
  }
  if (url.includes('/onboarding/profile-details')) {
    return 'profile-details';
  }
  if (url.includes('/onboarding/type')) {
    return 'type';
  }
  return null;
}
