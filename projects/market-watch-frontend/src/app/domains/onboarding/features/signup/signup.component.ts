import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, OnDestroy, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  email,
  form,
  FormField,
  minLength,
  pattern,
  required,
} from '@angular/forms/signals';
import { interval, Subscription } from 'rxjs';
import { ONBOARDING_API } from '../../data-access/api/onboarding.api';
import { OnboardingStore } from '../../data-access/store/onboarding-store';
import { SignupEmailSession } from '../../utils/signup-email-session';

interface SignupFormValue {
  email: string;
  password: string;
  confirmedAge: boolean;
  acceptedTerms: boolean;
  acceptedPrivacy: boolean;
}

@Component({
  selector: 'app-signup',
  imports: [FormField, RouterLink],
  templateUrl: './signup.component.html',
})
export class Signup implements OnDestroy {
  private readonly api = inject(ONBOARDING_API);
  private readonly destroyRef = inject(DestroyRef);
  private readonly onboardingStore = inject(OnboardingStore);
  private readonly signupEmailSession = inject(SignupEmailSession);
  private countdownSubscription: Subscription | null = null;

  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly passwordVisible = signal(false);
  protected readonly checkEmailVisible = signal(false);
  protected readonly resendSeconds = signal(0);
  protected readonly resending = signal(false);

  protected readonly signupModel = signal<SignupFormValue>({
    email: this.signupEmailSession.get(),
    password: '',
    confirmedAge: false,
    acceptedTerms: false,
    acceptedPrivacy: false,
  });

  protected readonly signupForm = form(this.signupModel, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Enter a valid email address' });

    required(path.password, { message: 'Password is required' });
    minLength(path.password, 8, { message: 'Use at least 8 characters' });
    pattern(path.password, /[A-Z]/, { message: 'Add one uppercase letter' });
    pattern(path.password, /\d/, { message: 'Add one number' });
    pattern(path.password, /[^A-Za-z0-9]/, { message: 'Add one symbol' });

    required(path.confirmedAge, { message: 'You must confirm you are 18 or older' });
    required(path.acceptedTerms, { message: 'You must agree to the Terms of Use' });
    required(path.acceptedPrivacy, {
      message: 'You must acknowledge the Privacy Policy',
    });
  });

  constructor() {
    if (this.signupEmailSession.get()) {
      this.checkEmailVisible.set(true);
      this.startCountdown();
    }
  }

  ngOnDestroy(): void {
    this.countdownSubscription?.unsubscribe();
  }

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  protected resendVerification(): void {
    if (this.resending() || this.resendSeconds() > 0) {
      return;
    }
    const emailAddress = this.signupModel().email.trim().toLowerCase();
    if (!emailAddress) {
      this.serverError.set('Enter your email again to start over.');
      return;
    }
    this.resending.set(true);
    this.serverError.set(null);
    this.api
      .resendVerification({ email: emailAddress })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.resending.set(false);
          this.startCountdown();
        },
        error: (error: HttpErrorResponse) => {
          this.resending.set(false);
          this.serverError.set(
            error.status === 429
              ? 'Please wait a moment before trying again.'
              : error.status === 0
                ? "We couldn't reach the server. Check your connection and try again."
                : 'We could not resend the email. Please try again.',
          );
        },
      });
  }

  protected startAgain(): void {
    this.checkEmailVisible.set(false);
    this.countdownSubscription?.unsubscribe();
    this.countdownSubscription = null;
    this.resendSeconds.set(0);
    this.serverError.set(null);
  }

  private startCountdown(): void {
    this.countdownSubscription?.unsubscribe();
    this.resendSeconds.set(60);
    this.countdownSubscription = interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const next = this.resendSeconds() - 1;
        this.resendSeconds.set(Math.max(next, 0));
        if (next <= 0) {
          this.countdownSubscription?.unsubscribe();
          this.countdownSubscription = null;
        }
      });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.signupForm().valid() || this.submitting()) {
      return;
    }

    const value = this.signupModel();
    const emailAddress = value.email.trim().toLowerCase();
    this.submitting.set(true);
    this.serverError.set(null);

    this.api
      .signup({
        email: emailAddress,
        password: value.password,
        acceptedTerms: true,
        acceptedPrivacy: true,
        confirmedAge: true,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.signupEmailSession.set(emailAddress);
          this.onboardingStore.setSignupEmail(emailAddress);
          this.signupModel.update((value) => ({ ...value, password: '' }));
          this.checkEmailVisible.set(true);
          this.startCountdown();
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          if (error.status === 409) {
            this.serverError.set(
              'An account with this email already exists. Log in instead.',
            );
          } else if (error.status === 0) {
            this.serverError.set(
              "We couldn't reach the server. Check your connection and try again.",
            );
          } else {
            this.serverError.set('We could not create your account. Please try again.');
          }
        },
      });
  }
}
