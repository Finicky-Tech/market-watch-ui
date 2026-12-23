import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiSuccessResponse } from '../../../../shared/data-access/interfaces/api.model';
import {
  UserStatus,
  UserType,
} from '../../../../shared/data-access/interfaces/user.model';

export interface SignupRequest {
  email: string;
  password: string;
  acceptedTerms: true;
  acceptedPrivacy: true;
  confirmedAge: true;
}

export interface SignupResponseData {
  id: string;
  status: UserStatus;
  createdAt: string;
}

export type SignupResponse = ApiSuccessResponse<SignupResponseData>;

export interface ResendVerificationRequest {
  email: string;
}

export interface ResendVerificationResponseData {
  message: string;
}

export type ResendVerificationResponse =
  ApiSuccessResponse<ResendVerificationResponseData>;

export interface VerifyEmailRequest {
  token: string;
}

export interface VerificationSessionData {
  accessToken: string;
  refreshToken: string;
  userId: string;
  status: UserStatus;
  onboardingCompletedAt: string | null;
}

export type VerifyEmailResponse = ApiSuccessResponse<VerificationSessionData>;

export interface OnboardingSnapshot {
  id: string;
  email: string;
  role: string;
  status: UserStatus;
  type: UserType | null;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
  onboardingCompletedAt: string | null;
  onboarding: {
    hasConsent: boolean;
    hasHomeAddress: boolean;
    hasStudentProfile: boolean;
  };
}

export type OnboardingSnapshotResponse = ApiSuccessResponse<OnboardingSnapshot>;

export interface ConsentRequest {
  acceptedTerms: true;
  acceptedPrivacy: true;
  confirmedAge: true;
}

export interface ConsentResponseData {
  acceptedAt: string;
}

export type ConsentResponse = ApiSuccessResponse<ConsentResponseData>;

export interface SetUserTypeRequest {
  type: UserType;
}

export interface SetUserTypeResponseData {
  type: UserType;
  updatedAt: string;
}

export type SetUserTypeResponse = ApiSuccessResponse<SetUserTypeResponseData>;

export interface StudentProfileRequest {
  dateOfBirth: string;
  institutionId: string;
  residenceName: string;
  nearestShoppingLocationId: string | null;
}

export interface StudentProfileResponseData {
  addressId: string;
  updatedAt: string;
}

export type StudentProfileResponse = ApiSuccessResponse<StudentProfileResponseData>;

export interface ProfileRequest {
  firstName: string;
  middleName?: string;
  lastName: string;
  phoneNumber: string;
}

export interface ProfileResponseData {
  updatedAt: string;
}

export type ProfileResponse = ApiSuccessResponse<ProfileResponseData>;

export interface CompleteOnboardingResponseData {
  onboardingCompletedAt: string;
}

export type CompleteOnboardingResponse =
  ApiSuccessResponse<CompleteOnboardingResponseData>;

export interface MissingOnboardingStepsErrorData {
  missing: string[];
}

export interface Institution {
  id: string;
  name: string;
  state: string;
  localGovernment: string;
  city: string;
}

export type InstitutionResponse = ApiSuccessResponse<Institution[]>;

export interface ShoppingLocation {
  id: string;
  name: string;
  type: string;
  localGovernment: string;
  city: string;
}

export type ShoppingLocationResponse = ApiSuccessResponse<ShoppingLocation[]>;

export interface OnboardingApiPort {
  signup(request: SignupRequest): Observable<SignupResponse>;
  resendVerification(
    request: ResendVerificationRequest,
  ): Observable<ResendVerificationResponse>;
  verifyEmail(request: VerifyEmailRequest): Observable<VerifyEmailResponse>;
  getSnapshot(userId: string): Observable<OnboardingSnapshotResponse>;
  saveConsent(userId: string, request: ConsentRequest): Observable<ConsentResponse>;
  setType(userId: string, request: SetUserTypeRequest): Observable<SetUserTypeResponse>;
  saveStudentProfile(
    userId: string,
    request: StudentProfileRequest,
  ): Observable<StudentProfileResponse>;
  saveProfile(userId: string, request: ProfileRequest): Observable<ProfileResponse>;
  completeOnboarding(userId: string): Observable<CompleteOnboardingResponse>;
  searchInstitutions(search: string): Observable<InstitutionResponse>;
  searchShoppingLocations(
    state: string,
    localGovernment: string,
  ): Observable<ShoppingLocationResponse>;
}

export const ONBOARDING_API = new InjectionToken<OnboardingApiPort>('ONBOARDING_API');
