import { routes } from './app.routes';
import { describe, expect, it } from 'vitest';

describe('routes', () => {
  it('redirects the app root to sign-in', () => {
    expect(routes[0]).toMatchObject({
      path: '',
      pathMatch: 'full',
      redirectTo: 'auth/signin',
    });
  });

  it('includes the signup and verification routes', () => {
    const authRoute = routes.find((route) => route.path === 'auth');
    const authChildren = authRoute?.children ?? [];

    expect(authChildren.map((route) => route.path)).toContain('signup');
    expect(authChildren.map((route) => route.path)).toContain('verify-email');
  });
});
