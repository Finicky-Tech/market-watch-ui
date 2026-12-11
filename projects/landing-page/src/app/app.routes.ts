import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Market Watch: Nigerian Food Prices and Market Shopping Lists',
    loadComponent: () =>
      import('./domains/landing-page/landing.component').then((module) => module.Landing),
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | Market Watch',
    data: { pageHeading: 'Privacy Policy' },
    loadComponent: () =>
      import('./domains/landing-page/ui/legal-notice/legal-notice.component').then(
        (module) => module.LegalNotice,
      ),
  },
  {
    path: 'terms',
    title: 'Terms | Market Watch',
    data: { pageHeading: 'Terms' },
    loadComponent: () =>
      import('./domains/landing-page/ui/legal-notice/legal-notice.component').then(
        (module) => module.LegalNotice,
      ),
  },
  {
    path: '**',
    title: 'Page not found | Market Watch',
    loadComponent: () =>
      import('./domains/landing-page/ui/not-found/not-found.component').then(
        (module) => module.NotFound,
      ),
  },
];
