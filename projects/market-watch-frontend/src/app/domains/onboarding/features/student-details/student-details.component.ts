import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  form,
  FormField,
  maxLength,
  minLength,
  required,
  validate,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  of,
  Subject,
  switchMap,
} from 'rxjs';
import {
  Institution,
  ONBOARDING_API,
  ShoppingLocation,
} from '../../data-access/api/onboarding.api';
import { OnboardingStore } from '../../data-access/store/onboarding-store';
import { isAtLeastEighteen, latestEligibleDateOfBirth } from '../../utils/student-age';

interface StudentFormValue {
  dateOfBirth: string;
  residenceName: string;
}

@Component({
  selector: 'app-student-details',
  imports: [FormField, RouterLink],
  templateUrl: './student-details.component.html',
})
export class StudentDetails {
  private readonly api = inject(ONBOARDING_API);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly onboardingStore = inject(OnboardingStore);
  private readonly institutionSearch = new Subject<string>();

  protected readonly latestBirthDate = latestEligibleDateOfBirth();
  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly ageError = signal(false);
  protected readonly schoolQuery = signal('');
  protected readonly institutionOptions = signal<Institution[]>([]);
  protected readonly selectedInstitution = signal<Institution | null>(null);
  protected readonly institutionsLoading = signal(false);
  protected readonly institutionsError = signal(false);
  protected readonly marketOptions = signal<ShoppingLocation[]>([]);
  protected readonly selectedMarket = signal<ShoppingLocation | null>(null);
  protected readonly marketsLoading = signal(false);
  protected readonly marketsLoaded = signal(false);
  protected readonly marketsError = signal(false);
  protected readonly replacingAddress =
    !!this.onboardingStore.snapshot()?.onboarding.hasHomeAddress;

  protected readonly studentModel = signal<StudentFormValue>({
    dateOfBirth: '',
    residenceName: '',
  });
  protected readonly studentForm = form(this.studentModel, (path) => {
    required(path.dateOfBirth, { message: 'Date of birth is required' });
    validate(path.dateOfBirth, ({ value }) => {
      const dateOfBirth = value();
      if (!dateOfBirth) {
        return null;
      }
      return isAtLeastEighteen(dateOfBirth)
        ? null
        : {
            kind: 'underage',
            message: 'You must be 18 or older to join as a student.',
          };
    });

    required(path.residenceName, { message: 'Residence name is required' });
    minLength(path.residenceName, 2, {
      message: 'Residence name must be at least 2 characters',
    });
    maxLength(path.residenceName, 200, {
      message: 'Residence name must be at most 200 characters',
    });
  });

  constructor() {
    this.institutionSearch
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        switchMap((search) => {
          if (search.trim().length < 2) {
            this.institutionsLoading.set(false);
            this.institutionOptions.set([]);
            return of(null);
          }
          this.institutionsLoading.set(true);
          this.institutionsError.set(false);
          return this.api.searchInstitutions(search.trim()).pipe(
            catchError(() => {
              this.institutionsError.set(true);
              return of(null);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((response) => {
        this.institutionsLoading.set(false);
        this.institutionOptions.set(response?.data ?? []);
      });
  }

  protected onSchoolInput(value: string): void {
    this.schoolQuery.set(value);
    this.selectedInstitution.set(null);
    this.institutionOptions.set([]);
    this.selectedMarket.set(null);
    this.marketOptions.set([]);
    this.marketsLoaded.set(false);
    this.marketsError.set(false);
    this.institutionSearch.next(value);
  }

  protected onSchoolInputEvent(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.onSchoolInput(target.value);
    }
  }

  protected chooseInstitution(institution: Institution): void {
    this.selectedInstitution.set(institution);
    this.schoolQuery.set(institution.name);
    this.institutionOptions.set([]);
    this.selectedMarket.set(null);
    this.marketOptions.set([]);
    this.marketsLoaded.set(false);
    this.loadMarkets(institution);
  }

  protected chooseMarket(market: ShoppingLocation): void {
    this.selectedMarket.set(market);
  }

  protected onMarketChange(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
      return;
    }
    this.selectedMarket.set(
      this.marketOptions().find((market) => market.id === target.value) ?? null,
    );
  }

  protected retryMarkets(): void {
    const institution = this.selectedInstitution();
    if (institution) {
      this.loadMarkets(institution);
    }
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const dateOfBirth = this.studentModel().dateOfBirth;
    this.ageError.set(!!dateOfBirth && !isAtLeastEighteen(dateOfBirth));

    if (
      !this.studentForm().valid() ||
      !this.selectedInstitution() ||
      !this.marketsLoaded() ||
      this.marketsError() ||
      (this.marketOptions().length > 0 && !this.selectedMarket()) ||
      this.submitting()
    ) {
      return;
    }

    const institution = this.selectedInstitution();
    if (!institution) {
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
      .saveStudentProfile(userId, {
        dateOfBirth,
        institutionId: institution.id,
        residenceName: this.studentModel().residenceName.trim(),
        nearestShoppingLocationId: this.selectedMarket()?.id ?? null,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const snapshot = this.onboardingStore.snapshot();
          if (snapshot) {
            this.onboardingStore.setSnapshot({
              ...snapshot,
              onboarding: {
                ...snapshot.onboarding,
                hasStudentProfile: true,
                hasHomeAddress: true,
              },
            });
          }
          this.submitting.set(false);
          void this.router.navigate(['/dashboard']);
        },
        error: (error: HttpErrorResponse) => {
          this.submitting.set(false);
          if (error.status === 400) {
            this.ageError.set(true);
            this.serverError.set('You must be 18 or older to join as a student.');
          } else if (error.status === 404) {
            this.serverError.set(
              'We could not find that school or market. Choose a listed option and try again.',
            );
          } else if (error.status === 409) {
            this.serverError.set('Choose a student account to save these details.');
          } else if (error.status === 0) {
            this.serverError.set(
              "We couldn't reach the server. Check your connection and try again.",
            );
          } else {
            this.serverError.set(
              'We could not save your student details. Please try again.',
            );
          }
        },
      });
  }

  private loadMarkets(institution: Institution): void {
    this.marketsLoading.set(true);
    this.marketsLoaded.set(false);
    this.marketsError.set(false);
    this.api
      .searchShoppingLocations(institution.state, institution.localGovernment)
      .pipe(
        catchError(() => {
          this.marketsError.set(true);
          return of(null);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((response) => {
        this.marketsLoading.set(false);
        this.marketsLoaded.set(true);
        this.marketOptions.set(response?.data ?? []);
        this.selectedMarket.set(null);
      });
  }
}
