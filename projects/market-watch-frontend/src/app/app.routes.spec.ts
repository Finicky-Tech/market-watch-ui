import '@angular/compiler';
import { routes } from './app.routes';
import { describe, expect, it } from 'vitest';

describe('routes', () => {
  it('routes the app root through onboarding', () => {
    expect(routes[0]).toMatchObject({
      path: '',
      pathMatch: 'full',
      redirectTo: 'dashboard',
    });
    expect(routes[0].canActivate).toBeUndefined();
  });

  it('includes the signup and verification routes', () => {
    const authRoute = routes.find((route) => route.path === 'auth');
    const authChildren = authRoute?.children ?? [];

    expect(authChildren.map((route) => route.path)).toContain('signup');
    expect(authChildren.map((route) => route.path)).toContain('verify-email');
  });

  it('routes student and home-address steps to onboarding features', () => {
    const onboardingRoute = routes.find((route) => route.path === 'onboarding');
    const onboardingChildren = onboardingRoute?.children ?? [];

    expect(onboardingChildren.map((route) => route.path)).toContain('student-details');
    expect(onboardingChildren.map((route) => route.path)).toContain('home-address');
  });
});
