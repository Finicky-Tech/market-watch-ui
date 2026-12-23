import { Service } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { ApiSuccessResponse } from '../../../../shared/data-access/interfaces/api.model';
import {
  UserStatusEnum,
  UserTypeEnum,
} from '../../../../shared/data-access/interfaces/user.model';
import {
  CompleteOnboardingResponse,
  ConsentRequest,
  ConsentResponse,
  InstitutionResponse,
  OnboardingApiPort,
  OnboardingSnapshot,
  OnboardingSnapshotResponse,
  ProfileRequest,
  ProfileResponse,
  ResendVerificationRequest,
  ResendVerificationResponse,
  SetUserTypeRequest,
  SetUserTypeResponse,
  ShoppingLocationResponse,
  SignupRequest,
  SignupResponse,
  StudentProfileRequest,
  StudentProfileResponse,
  VerifyEmailRequest,
  VerifyEmailResponse,
} from './onboarding.api';

function envelope<T>(data: T, message = 'Request successful'): ApiSuccessResponse<T> {
  return {
    success: true,
    statusCode: 200,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
}

@Service()
export class MockOnboardingService implements OnboardingApiPort {
  private snapshot: OnboardingSnapshot = {
    id: 'mock-user',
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
  };

  signup(request: SignupRequest): Observable<SignupResponse> {
    this.snapshot = { ...this.snapshot, email: request.email };
    return of({
      ...envelope(
        {
          id: 'mock-user',
          status: UserStatusEnum.PENDING,
          createdAt: new Date().toISOString(),
        },
        'Account created',
      ),
      statusCode: 201,
    });
  }

  resendVerification(
    request: ResendVerificationRequest,
  ): Observable<ResendVerificationResponse> {
    return of(envelope({ message: `Verification email sent to ${request.email}` }));
  }

  verifyEmail(request: VerifyEmailRequest): Observable<VerifyEmailResponse> {
    if (request.token === 'expired') {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 410,
            error: {
              success: false,
              statusCode: 410,
              message: 'This link has expired.',
              data: null,
              timestamp: new Date().toISOString(),
              error: { name: 'VerificationExpired' },
            },
          }),
      );
    }
    if (request.token === 'used') {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 409,
            error: {
              success: false,
              statusCode: 409,
              message: 'This link has already been used.',
              data: null,
              timestamp: new Date().toISOString(),
              error: { name: 'VerificationUsed' },
            },
          }),
      );
    }
    if (!request.token || request.token === 'invalid') {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 400,
            error: {
              success: false,
              statusCode: 400,
              message: 'This link is not valid.',
              data: null,
              timestamp: new Date().toISOString(),
              error: { name: 'VerificationInvalid' },
            },
          }),
      );
    }
    return of(
      envelope({
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        userId: this.snapshot.id,
        status: UserStatusEnum.ACTIVE,
        onboardingCompletedAt: null,
      }),
    );
  }

  getSnapshot(userId: string): Observable<OnboardingSnapshotResponse> {
    return of(envelope({ ...this.snapshot, id: userId }));
  }

  saveConsent(userId: string, request: ConsentRequest): Observable<ConsentResponse> {
    this.snapshot = {
      ...this.snapshot,
      id: userId,
      onboarding: { ...this.snapshot.onboarding, hasConsent: true },
    };
    void request;
    return of(envelope({ acceptedAt: new Date().toISOString() }));
  }

  setType(userId: string, request: SetUserTypeRequest): Observable<SetUserTypeResponse> {
    this.snapshot = { ...this.snapshot, id: userId, type: request.type };
    if (request.type === UserTypeEnum.REGULAR) {
      this.snapshot = {
        ...this.snapshot,
        onboarding: { ...this.snapshot.onboarding, hasStudentProfile: false },
      };
    }
    return of(envelope({ type: request.type, updatedAt: new Date().toISOString() }));
  }

  saveStudentProfile(
    userId: string,
    request: StudentProfileRequest,
  ): Observable<StudentProfileResponse> {
    this.snapshot = {
      ...this.snapshot,
      id: userId,
      onboarding: { ...this.snapshot.onboarding, hasStudentProfile: true },
    };
    void request;
    return of(
      envelope({
        addressId: 'mock-address',
        updatedAt: new Date().toISOString(),
      }),
    );
  }

  saveProfile(userId: string, request: ProfileRequest): Observable<ProfileResponse> {
    this.snapshot = {
      ...this.snapshot,
      id: userId,
      firstName: request.firstName,
      middleName: request.middleName ?? null,
      lastName: request.lastName,
      phoneNumber: request.phoneNumber,
    };
    return of(envelope({ updatedAt: new Date().toISOString() }));
  }

  completeOnboarding(userId: string): Observable<CompleteOnboardingResponse> {
    const missing: string[] = [];
    if (!this.snapshot.type) {
      missing.push('type');
    }
    if (
      this.snapshot.type === UserTypeEnum.REGULAR &&
      !this.snapshot.onboarding.hasHomeAddress
    ) {
      missing.push('address');
    }
    if (
      this.snapshot.type === UserTypeEnum.STUDENT &&
      !this.snapshot.onboarding.hasStudentProfile
    ) {
      missing.push('studentProfile');
    }
    if (
      !this.snapshot.firstName ||
      !this.snapshot.lastName ||
      !this.snapshot.phoneNumber
    ) {
      missing.push('profile');
    }
    if (missing.length > 0) {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 422,
            error: {
              success: false,
              statusCode: 422,
              message: `Missing onboarding details: ${missing.join(', ')}`,
              data: null,
              timestamp: new Date().toISOString(),
              error: { name: 'UnprocessableOnboarding' },
            },
          }),
      );
    }

    const completedAt = new Date().toISOString();
    this.snapshot = {
      ...this.snapshot,
      id: userId,
      onboardingCompletedAt: completedAt,
    };
    return of(envelope({ onboardingCompletedAt: completedAt }));
  }

  searchInstitutions(search: string): Observable<InstitutionResponse> {
    void search;
    return of(
      envelope([
        {
          id: 'institution-1',
          name: 'Example University',
          state: 'FCT',
          localGovernment: 'Gwagwalada',
          city: 'Gwagwalada',
        },
      ]),
    );
  }

  searchShoppingLocations(
    state: string,
    localGovernment: string,
  ): Observable<ShoppingLocationResponse> {
    void state;
    void localGovernment;
    return of(
      envelope([
        {
          id: 'location-1',
          name: 'Gwagwalada Market',
          type: 'MARKET',
          localGovernment: 'Gwagwalada',
          city: 'Gwagwalada',
        },
      ]),
    );
  }
}
