export interface Environment {
  readonly production: boolean;
  readonly apiBaseUrl: string;
  readonly mockOnboardingApi: boolean;
  readonly subscriptionsEnabled: boolean;
}
