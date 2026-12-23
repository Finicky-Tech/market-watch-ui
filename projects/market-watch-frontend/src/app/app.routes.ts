import { Routes } from '@angular/router';
import { onboardingGuard } from './domains/onboarding/utils/onboarding.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [onboardingGuard],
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
    path: 'dashboard',
    canActivate: [onboardingGuard],
    children: [
      {
        path: 'profile/addresses',
        title: 'Market Watch | Add your Home Address',
        loadComponent: () =>
          import('./domains/user/user-address/features/address-submission/address-submission.component').then(
            (module) => module.AddressSubmission,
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
          import('./domains/onboarding/features/onboarding-shell/onboarding-shell.component').then(
            (module) => module.OnboardingShell,
          ),
      },
      {
        path: 'type',
        title: 'Market Watch | Tell us about you',
        data: { title: 'Tell us about you' },
        loadComponent: () =>
          import('./domains/onboarding/features/onboarding-shell/onboarding-shell.component').then(
            (module) => module.OnboardingShell,
          ),
      },
      {
        path: 'student-details',
        title: 'Market Watch | Student details',
        data: { title: 'Student details' },
        loadComponent: () =>
          import('./domains/onboarding/features/onboarding-shell/onboarding-shell.component').then(
            (module) => module.OnboardingShell,
          ),
      },
      {
        path: 'home-address',
        title: 'Market Watch | Home address',
        data: { title: 'Home address' },
        loadComponent: () =>
          import('./domains/onboarding/features/onboarding-shell/onboarding-shell.component').then(
            (module) => module.OnboardingShell,
          ),
      },
      {
        path: 'profile-details',
        title: 'Market Watch | Your details',
        data: { title: 'Your details' },
        loadComponent: () =>
          import('./domains/onboarding/features/onboarding-shell/onboarding-shell.component').then(
            (module) => module.OnboardingShell,
          ),
      },
    ],
  },
];
