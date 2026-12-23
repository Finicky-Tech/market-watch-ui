import { OnboardingSnapshot } from '../api/onboarding.api';

export type OnboardingStep =
  | 'review-consent'
  | 'type'
  | 'student-details'
  | 'home-address'
  | 'profile-details'
  | 'complete';

export interface OnboardingState {
  snapshot: OnboardingSnapshot | null;
  signupEmail: string;
  userId: string | null;
}

export const initialOnboardingState: OnboardingState = {
  snapshot: null,
  signupEmail: '',
  userId: null,
};
