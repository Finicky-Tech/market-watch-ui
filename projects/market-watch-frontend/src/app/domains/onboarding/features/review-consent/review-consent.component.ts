import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { form, FormField, required } from '@angular/forms/signals';
import { ONBOARDING_API } from '../../data-access/api/onboarding.api';
import { OnboardingStore } from '../../data-access/store/onboarding-store';

interface ConsentFormValue {
  confirmedAge: boolean;
  acceptedTerms: boolean;
  acceptedPrivacy: boolean;
}

@Component({
  selector: 'app-review-consent',
  imports: [FormField],
  templateUrl: './review-consent.component.html',
})
export class ReviewConsent {
  private readonly api = inject(ONBOARDING_API);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly onboardingStore = inject(OnboardingStore);

  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly consentModel = signal<ConsentFormValue>({
    confirmedAge: false,
    acceptedTerms: false,
    acceptedPrivacy: false,
  });
  protected readonly consentForm = form(this.consentModel, (path) => {
    required(path.confirmedAge, { message: 'You must confirm you are 18 or older' });
    required(path.acceptedTerms, { message: 'You must agree to the Terms of Use' });
    required(path.acceptedPrivacy, {
      message: 'You must acknowledge the Privacy Policy',
    });
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (!this.consentForm().valid() || this.submitting()) {
      return;
    }

    const userId = this.onboardingStore.userId();
    if (!userId) {
      this.serverError.set('Your session is missing. Log in again.');
      return;
    }

    this.submitting.set(true);
    this.serverError.set(null);
    this.api
      .saveConsent(userId, {
        acceptedTerms: true,
        acceptedPrivacy: true,
        confirmedAge: true,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.submitting.set(false);
          const snapshot = this.onboardingStore.snapshot();
          if (snapshot) {
            this.onboardingStore.setSnapshot({
              ...snapshot,
              onboarding: { ...snapshot.onboarding, hasConsent: true },
            });
          }
          void this.router.navigate(['/dashboard']);
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          this.serverError.set(
            error.status === 0
              ? "We couldn't reach the server. Check your connection and try again."
              : 'We could not save your consent. Please try again.',
          );
        },
      });
  }
}
