import { UserTypeEnum } from '../../../shared/data-access/interfaces/user.model';
import { OnboardingSnapshot } from '../data-access/api/onboarding.api';
import { OnboardingStep } from '../data-access/store/onboarding-state';

export function resolveOnboardingStep(
  snapshot: OnboardingSnapshot | null,
): OnboardingStep | null {
  if (!snapshot) {
    return null;
  }

  if (snapshot.role !== 'CONTRIBUTOR') {
    return null;
  }

  if (snapshot.onboardingCompletedAt) {
    return 'complete';
  }

  if (!snapshot.onboarding.hasConsent) {
    return 'review-consent';
  }

  if (!snapshot.type) {
    return 'type';
  }

  if (snapshot.type === UserTypeEnum.STUDENT && !snapshot.onboarding.hasStudentProfile) {
    return 'student-details';
  }

  if (snapshot.type === UserTypeEnum.REGULAR && !snapshot.onboarding.hasHomeAddress) {
    return 'home-address';
  }

  if (!snapshot.firstName || !snapshot.lastName || !snapshot.phoneNumber) {
    return 'profile-details';
  }

  return 'complete';
}
