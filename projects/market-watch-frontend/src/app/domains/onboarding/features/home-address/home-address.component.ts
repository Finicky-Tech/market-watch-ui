import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AddressSubmission } from '../../../user/user-address/features/address-submission/address-submission.component';
import { AuthStore } from '../../../auth/data-access/store/auth.store';
import { OnboardingStore } from '../../data-access/store/onboarding-store';

@Component({
  selector: 'app-onboarding-home-address',
  imports: [AddressSubmission, RouterLink],
  template: `
    <main class="mx-auto w-full max-w-md px-4 py-8">
      <header class="mb-6">
        @if (onboardingMode) {
          <a
            routerLink="/onboarding/type"
            class="inline-flex min-h-11 items-center font-semibold text-ink underline"
          >
            Back
          </a>
        }
        <h1 class="mt-4 text-heading font-bold text-ink">Home address</h1>
        <p class="mt-2 text-base text-ink-muted">Add the address where you live.</p>
      </header>
      @if (authStore.user(); as userId) {
        <app-address-submission [userId]="userId" (addressSaved)="onAddressSaved()" />
      } @else {
        <p
          class="rounded-md border border-error-line bg-error-tint p-3 text-sm text-error-text"
          role="alert"
        >
          Your session is missing.
          <a routerLink="/auth/signin" class="underline">Log in again</a>.
        </p>
      }
    </main>
  `,
})
export class OnboardingHomeAddress {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly onboardingStore = inject(OnboardingStore);
  protected readonly authStore = inject(AuthStore);
  protected readonly onboardingMode = this.route.snapshot.data['onboardingMode'] === true;

  protected onAddressSaved(): void {
    if (!this.onboardingMode) {
      return;
    }

    const snapshot = this.onboardingStore.snapshot();
    if (snapshot) {
      this.onboardingStore.setSnapshot({
        ...snapshot,
        onboarding: { ...snapshot.onboarding, hasHomeAddress: true },
      });
    }
    void this.router.navigate(['/dashboard']);
  }
}
