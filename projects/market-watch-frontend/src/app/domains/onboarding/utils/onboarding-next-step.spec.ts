import { describe, expect, it } from 'vitest';
import {
  UserStatusEnum,
  UserTypeEnum,
} from '../../../shared/data-access/interfaces/user.model';
import { OnboardingSnapshot } from '../data-access/api/onboarding.api';
import { resolveOnboardingStep } from './onboarding-next-step';

function snapshot(overrides: Partial<OnboardingSnapshot> = {}): OnboardingSnapshot {
  return {
    id: 'user-1',
    email: 'ada@example.com',
    role: 'CONTRIBUTOR',
    status: UserStatusEnum.ACTIVE,
    type: null,
    firstName: null,
    middleName: null,
    lastName: null,
    phoneNumber: null,
    onboardingCompletedAt: null,
    onboarding: {
      hasConsent: true,
      hasHomeAddress: false,
      hasStudentProfile: false,
    },
    ...overrides,
  };
}

describe('resolveOnboardingStep', () => {
  it('returns consent before any profile step', () => {
    expect(
      resolveOnboardingStep(
        snapshot({
          onboarding: {
            hasConsent: false,
            hasHomeAddress: true,
            hasStudentProfile: true,
          },
        }),
      ),
    ).toBe('review-consent');
  });

  it('returns type for a new contributor', () => {
    expect(resolveOnboardingStep(snapshot())).toBe('type');
  });

  it('routes a student to student details', () => {
    expect(resolveOnboardingStep(snapshot({ type: UserTypeEnum.STUDENT }))).toBe(
      'student-details',
    );
  });

  it('routes a regular user to address first', () => {
    expect(resolveOnboardingStep(snapshot({ type: UserTypeEnum.REGULAR }))).toBe(
      'home-address',
    );
  });

  it('routes to profile details after address or student profile', () => {
    expect(
      resolveOnboardingStep(
        snapshot({
          type: UserTypeEnum.REGULAR,
          onboarding: {
            hasConsent: true,
            hasHomeAddress: true,
            hasStudentProfile: false,
          },
        }),
      ),
    ).toBe('profile-details');
  });

  it('returns complete for a finished contributor', () => {
    expect(
      resolveOnboardingStep(
        snapshot({
          type: UserTypeEnum.REGULAR,
          firstName: 'Ada',
          lastName: 'Lovelace',
          phoneNumber: '08012345678',
          onboardingCompletedAt: '2026-12-23T10:00:00.000Z',
          onboarding: {
            hasConsent: true,
            hasHomeAddress: true,
            hasStudentProfile: false,
          },
        }),
      ),
    ).toBe('complete');
  });

  it('bypasses onboarding for staff and admins', () => {
    expect(resolveOnboardingStep(snapshot({ role: 'STAFF' }))).toBeNull();
  });
});
