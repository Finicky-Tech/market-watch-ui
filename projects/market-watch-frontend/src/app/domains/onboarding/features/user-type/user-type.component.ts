import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { ONBOARDING_API } from '../../data-access/api/onboarding.api';
import { OnboardingStore } from '../../data-access/store/onboarding-store';
import { UserTypeEnum } from '../../../../shared/data-access/interfaces/user.model';

@Component({
  selector: 'app-user-type',
  templateUrl: './user-type.component.html',
})
export class UserType {
  private readonly api = inject(ONBOARDING_API);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly onboardingStore = inject(OnboardingStore);

  protected readonly selectedType = signal<UserTypeEnum | null>(
    this.onboardingStore.snapshot()?.type as UserTypeEnum | null,
  );
  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly UserTypeEnum = UserTypeEnum;

  protected selectType(type: UserTypeEnum): void {
    this.selectedType.set(type);
  }

  protected switchingStudentToRegular(): boolean {
    return (
      this.onboardingStore.snapshot()?.type === UserTypeEnum.STUDENT &&
      this.selectedType() === UserTypeEnum.REGULAR
    );
  }

  protected legacyAddressWarning(): boolean {
    return !!(
      this.onboardingStore.snapshot()?.onboarding.hasHomeAddress &&
      this.selectedType() === UserTypeEnum.STUDENT
    );
  }

  protected submit(): void {
    const type = this.selectedType();
    const userId = this.onboardingStore.userId();
    if (!type || !userId || this.submitting()) {
      return;
    }

    const savedType = this.onboardingStore.snapshot()?.type;
    if (savedType === type) {
      void this.router.navigate(['/dashboard']);
      return;
    }

    this.submitting.set(true);
    this.serverError.set(null);
    this.api
      .setType(userId, { type })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.submitting.set(false);
          const snapshot = this.onboardingStore.snapshot();
          if (snapshot) {
            this.onboardingStore.setSnapshot({
              ...snapshot,
              type,
              onboarding: {
                ...snapshot.onboarding,
                hasStudentProfile:
                  type === UserTypeEnum.STUDENT
                    ? snapshot.onboarding.hasStudentProfile
                    : false,
              },
            });
          }
          void this.router.navigate(['/dashboard']);
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          this.serverError.set(
            error.status === 409
              ? 'Onboarding is already complete.'
              : error.status === 0
                ? "We couldn't reach the server. Check your connection and try again."
                : 'We could not save your choice. Please try again.',
          );
        },
      });
  }
}
