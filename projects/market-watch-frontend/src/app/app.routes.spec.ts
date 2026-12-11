import { routes } from './app.routes';

describe('routes', () => {
  it('redirects the app root to sign-in', () => {
    expect(routes[0]).toMatchObject({
      path: '',
      pathMatch: 'full',
      redirectTo: 'auth/signin',
    });
  });
});
