import { Routes } from '@angular/router';
import { onboardingGuard } from './domains/onboarding/utils/onboarding.guard';
import { planOfferGuard } from './domains/onboarding/utils/plan-offer.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'auth',
    children: [
      {
        path: 'signup',
        title: 'Market Watch | Create your User Account',
        loadComponent: () =>
          import('./domains/onboarding/features/signup/signup.component').then(
            (module) => module.Signup,
          ),
      },
      {
        path: 'verify-email',
        title: 'Market Watch | Confirming your email',
        loadComponent: () =>
          import('./domains/onboarding/features/verify-email/verify-email.component').then(
            (module) => module.VerifyEmail,
          ),
      },
      {
        path: 'signin',
        title: 'Market Watch | Login to your Market Watch Account',
        loadComponent: () =>
          import('./domains/auth/features/signin/signin.component').then(
            (module) => module.Signin,
          ),
      },
    ],
  },
  {
    path: 'plans',
    canActivate: [planOfferGuard],
    title: 'Market Watch | Choose a plan',
    loadComponent: () =>
      import('./domains/onboarding/features/plan-offer/plan-offer.component').then(
        (module) => module.PlanOffer,
      ),
  },
  {
    path: 'dashboard',
    canActivate: [onboardingGuard],
    children: [
      {
        path: 'profile/addresses',
        title: 'Market Watch | Add your Home Address',
        data: { onboardingMode: false },
        loadComponent: () =>
          import('./domains/onboarding/features/home-address/home-address.component').then(
            (module) => module.OnboardingHomeAddress,
          ),
      },
    ],
  },
  {
    path: 'onboarding',
    canActivate: [onboardingGuard],
    children: [
      {
        path: 'review-consent',
        title: 'Market Watch | Review consent',
        data: { title: 'Review consent' },
        loadComponent: () =>
          import('./domains/onboarding/features/review-consent/review-consent.component').then(
            (module) => module.ReviewConsent,
          ),
      },
      {
        path: 'type',
        title: 'Market Watch | Tell us about you',
        data: { title: 'Tell us about you' },
        loadComponent: () =>
          import('./domains/onboarding/features/user-type/user-type.component').then(
            (module) => module.UserType,
          ),
      },
      {
        path: 'student-details',
        title: 'Market Watch | Student details',
        data: { title: 'Student details' },
        loadComponent: () =>
          import('./domains/onboarding/features/student-details/student-details.component').then(
            (module) => module.StudentDetails,
          ),
      },
      {
        path: 'home-address',
        title: 'Market Watch | Home address',
        data: { title: 'Home address', onboardingMode: true },
        loadComponent: () =>
          import('./domains/onboarding/features/home-address/home-address.component').then(
            (module) => module.OnboardingHomeAddress,
          ),
      },
      {
        path: 'profile-details',
        title: 'Market Watch | Your details',
        data: { title: 'Your details' },
        loadComponent: () =>
          import('./domains/onboarding/features/profile-details/profile-details.component').then(
            (module) => module.ProfileDetails,
          ),
      },
    ],
  },
];
