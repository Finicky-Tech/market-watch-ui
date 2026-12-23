import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import {
  CompleteOnboardingResponse,
  ConsentRequest,
  ConsentResponse,
  InstitutionResponse,
  OnboardingApiPort,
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

const USER_PATH = '/api/v1/identity/users';

@Service()
export class OnboardingService implements OnboardingApiPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  signup(request: SignupRequest): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(`${this.baseUrl}${USER_PATH}`, request);
  }

  resendVerification(
    request: ResendVerificationRequest,
  ): Observable<ResendVerificationResponse> {
    return this.http.post<ResendVerificationResponse>(
      `${this.baseUrl}${USER_PATH}/verification-email`,
      request,
    );
  }

  verifyEmail(request: VerifyEmailRequest): Observable<VerifyEmailResponse> {
    return this.http.post<VerifyEmailResponse>(
      `${this.baseUrl}/api/v1/identity/verify-email`,
      request,
    );
  }

  getSnapshot(userId: string): Observable<OnboardingSnapshotResponse> {
    return this.http.get<OnboardingSnapshotResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}`,
    );
  }

  saveConsent(userId: string, request: ConsentRequest): Observable<ConsentResponse> {
    return this.http.post<ConsentResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}/consents`,
      request,
    );
  }

  setType(userId: string, request: SetUserTypeRequest): Observable<SetUserTypeResponse> {
    return this.http.patch<SetUserTypeResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}/type`,
      request,
    );
  }

  saveStudentProfile(
    userId: string,
    request: StudentProfileRequest,
  ): Observable<StudentProfileResponse> {
    return this.http.put<StudentProfileResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}/student-profile`,
      request,
    );
  }

  saveProfile(userId: string, request: ProfileRequest): Observable<ProfileResponse> {
    return this.http.patch<ProfileResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}/profile`,
      request,
    );
  }

  completeOnboarding(userId: string): Observable<CompleteOnboardingResponse> {
    return this.http.post<CompleteOnboardingResponse>(
      `${this.baseUrl}${USER_PATH}/${encodeURIComponent(userId)}/onboarding/complete`,
      {},
    );
  }

  searchInstitutions(search: string): Observable<InstitutionResponse> {
    return this.http.get<InstitutionResponse>(
      `${this.baseUrl}/api/v1/institutions?search=${encodeURIComponent(search)}`,
    );
  }

  searchShoppingLocations(
    state: string,
    localGovernment: string,
  ): Observable<ShoppingLocationResponse> {
    const params = new URLSearchParams({ state, localGovernment });
    return this.http.get<ShoppingLocationResponse>(
      `${this.baseUrl}/api/v1/shopping-locations?${params.toString()}`,
    );
  }
}
