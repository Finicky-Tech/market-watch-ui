import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import {
  form,
  FormField,
  maxLength,
  minLength,
  pattern,
  required,
} from '@angular/forms/signals';
import { ONBOARDING_API } from '../../data-access/api/onboarding.api';
import { OnboardingStore } from '../../data-access/store/onboarding-store';
import { environment } from '../../../../../environments/environment';
import { PlanOfferSession } from '../../utils/plan-offer-session';

interface ProfileFormValue {
  firstName: string;
  middleName: string;
  lastName: string;
  phoneNumber: string;
}

@Component({
  selector: 'app-profile-details',
  imports: [FormField],
  templateUrl: './profile-details.component.html',
})
export class ProfileDetails {
  private readonly api = inject(ONBOARDING_API);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly onboardingStore = inject(OnboardingStore);
  private readonly planOfferSession = inject(PlanOfferSession);

  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly profileModel = signal<ProfileFormValue>({
    firstName: this.onboardingStore.snapshot()?.firstName ?? '',
    middleName: this.onboardingStore.snapshot()?.middleName ?? '',
    lastName: this.onboardingStore.snapshot()?.lastName ?? '',
    phoneNumber: this.onboardingStore.snapshot()?.phoneNumber ?? '',
  });
  protected readonly profileForm = form(this.profileModel, (path) => {
    required(path.firstName, { message: 'First name is required' });
    minLength(path.firstName, 2, { message: 'Use at least 2 characters' });
    maxLength(path.firstName, 40, { message: 'Use at most 40 characters' });

    minLength(path.middleName, 2, { message: 'Use at least 2 characters' });
    maxLength(path.middleName, 40, { message: 'Use at most 40 characters' });

    required(path.lastName, { message: 'Last name is required' });
    minLength(path.lastName, 2, { message: 'Use at least 2 characters' });
    maxLength(path.lastName, 40, { message: 'Use at most 40 characters' });

    required(path.phoneNumber, { message: 'Phone number is required' });
    pattern(path.phoneNumber, /^(?:\+234|234|0)\d{10}$/i, {
      message: 'Enter a valid Nigerian mobile number',
    });
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (!this.profileForm().valid() || this.submitting()) {
      return;
    }

    const userId = this.onboardingStore.userId();
    if (!userId) {
      this.serverError.set('Your session is missing. Log in again.');
      return;
    }

    const value = this.profileModel();
    const middleName = value.middleName.trim();
    this.submitting.set(true);
    this.serverError.set(null);

    this.api
      .saveProfile(userId, {
        firstName: value.firstName.trim(),
        ...(middleName ? { middleName } : {}),
        lastName: value.lastName.trim(),
        phoneNumber: value.phoneNumber.trim(),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const snapshot = this.onboardingStore.snapshot();
          if (snapshot) {
            this.onboardingStore.setSnapshot({
              ...snapshot,
              firstName: value.firstName.trim(),
              middleName: middleName || null,
              lastName: value.lastName.trim(),
              phoneNumber: value.phoneNumber.trim(),
            });
          }
          this.completeOnboarding(userId);
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          if (error.status === 409) {
            this.serverError.set(
              'This phone number is already linked to another account.',
            );
          } else if (error.status === 0) {
            this.serverError.set(
              "We couldn't reach the server. Check your connection and try again.",
            );
          } else {
            this.serverError.set('We could not save your details. Please try again.');
          }
        },
      });
  }

  private completeOnboarding(userId: string): void {
    this.api
      .completeOnboarding(userId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.submitting.set(false);
          const snapshot = this.onboardingStore.snapshot();
          if (snapshot) {
            this.onboardingStore.setSnapshot({
              ...snapshot,
              firstName: this.profileModel().firstName.trim(),
              middleName: this.profileModel().middleName.trim() || null,
              lastName: this.profileModel().lastName.trim(),
              phoneNumber: this.profileModel().phoneNumber.trim(),
              onboardingCompletedAt: response.data.onboardingCompletedAt,
            });
            this.onboardingStore.reset();
          }
          if (environment.subscriptionsEnabled) {
            this.planOfferSession.markAvailable();
            void this.router.navigate(['/plans']);
          } else {
            void this.router.navigate(['/dashboard']);
          }
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          if (error.status === 422) {
            this.serverError.set(
              'Some onboarding details are still missing. Please complete the required step.',
            );
            void this.router.navigate(['/dashboard']);
            return;
          }
          this.serverError.set(
            error.status === 0
              ? "We couldn't reach the server. Check your connection and try again."
              : 'We could not finish onboarding. Please try again.',
          );
        },
      });
  }
}
