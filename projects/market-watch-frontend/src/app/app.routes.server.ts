import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'auth/signup',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'auth/signin',
    renderMode: RenderMode.Client,
  },
  {
    path: 'dashboard/profile/addresses',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
