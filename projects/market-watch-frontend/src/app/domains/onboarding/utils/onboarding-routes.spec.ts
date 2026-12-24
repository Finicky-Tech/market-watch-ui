import { describe, expect, it } from 'vitest';
import { onboardingRouteForStep, onboardingStepFromUrl } from './onboarding-routes';

describe('onboarding routes', () => {
  it('maps every incomplete step to a route', () => {
    expect(onboardingRouteForStep('review-consent')).toBe('/onboarding/review-consent');
    expect(onboardingRouteForStep('type')).toBe('/onboarding/type');
    expect(onboardingRouteForStep('student-details')).toBe('/onboarding/student-details');
    expect(onboardingRouteForStep('home-address')).toBe('/onboarding/home-address');
    expect(onboardingRouteForStep('profile-details')).toBe('/onboarding/profile-details');
  });

  it('maps onboarding URLs back to their step', () => {
    expect(onboardingStepFromUrl('/onboarding/type')).toBe('type');
    expect(onboardingStepFromUrl('/onboarding/home-address')).toBe('home-address');
    expect(onboardingStepFromUrl('/dashboard')).toBeNull();
  });
});
