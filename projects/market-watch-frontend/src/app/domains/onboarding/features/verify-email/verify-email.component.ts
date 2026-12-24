import { HttpErrorResponse } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, inject, PLATFORM_ID, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { email, form, FormField, required } from '@angular/forms/signals';
import { ONBOARDING_API } from '../../data-access/api/onboarding.api';
import { SignupEmailSession } from '../../utils/signup-email-session';
import { AuthStore } from '../../../auth/data-access/store/auth.store';
import {
  VerificationState,
  verificationStateFromHttpStatus,
} from '../../utils/verification-state';

@Component({
  selector: 'app-verify-email',
  imports: [FormField, RouterLink],
  templateUrl: './verify-email.component.html',
})
export class VerifyEmail {
  private readonly api = inject(ONBOARDING_API);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly authStore = inject(AuthStore);
  private readonly signupEmailSession = inject(SignupEmailSession);

  protected readonly state = signal<VerificationState>('confirming');
  protected readonly resending = signal(false);
  protected readonly resendError = signal<string | null>(null);
  protected readonly resendModel = signal({ email: this.signupEmailSession.get() });
  protected readonly resendForm = form(this.resendModel, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Enter a valid email address' });
  });

  constructor() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (isPlatformBrowser(this.platformId)) {
      window.history.replaceState(window.history.state, '', window.location.pathname);
    }
    if (!token) {
      this.state.set('invalid');
      return;
    }
    this.verify(token);
  }

  protected resend(event: Event): void {
    event.preventDefault();
    if (!this.resendForm().valid() || this.resending()) {
      return;
    }
    const resendEmail = this.resendModel().email.trim().toLowerCase();
    this.resending.set(true);
    this.resendError.set(null);
    this.api
      .resendVerification({ email: resendEmail })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.resending.set(false);
          this.signupEmailSession.set(resendEmail);
          void this.router.navigate(['/auth/signup']);
        },
        error: (error: HttpErrorResponse) => {
          this.resending.set(false);
          this.resendError.set(
            error.status === 429
              ? 'Please wait a moment before trying again.'
              : 'We could not resend the email. Please try again.',
          );
        },
      });
  }

  private verify(token: string): void {
    this.api
      .verifyEmail({ token })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.authStore.setVerifiedSession(
            response.data.userId,
            response.data.accessToken,
            response.data.refreshToken,
            response.data.onboardingCompletedAt,
          );
          this.signupEmailSession.clear();
          void this.router.navigate(['/dashboard']);
        },
        error: (error: HttpErrorResponse) => {
          this.state.set(verificationStateFromHttpStatus(error.status));
        },
      });
  }
}
