import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'auth/signin',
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
];
