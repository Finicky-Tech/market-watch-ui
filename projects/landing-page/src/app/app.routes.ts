import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Market Watch | Create & Track Your Personal Feeding Budget',
    loadComponent: () =>
      import('./domains/landing-page/landing.component').then((module) => module.Landing),
  },
];
