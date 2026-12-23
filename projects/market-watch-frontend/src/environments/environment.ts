import { Environment } from './environment.interface';

export const environment = {
  production: true,
  apiBaseUrl: 'https://api.market-watch.com.ng',
  mockOnboardingApi: false,
} satisfies Environment;
