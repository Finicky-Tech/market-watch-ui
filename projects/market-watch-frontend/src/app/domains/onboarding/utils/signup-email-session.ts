import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';

@Service()
export class SignupEmailSession {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly key = 'market-watch:signup-email';

  get(): string {
    if (!isPlatformBrowser(this.platformId)) {
      return '';
    }
    return sessionStorage.getItem(this.key)?.trim() ?? '';
  }

  set(email: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    sessionStorage.setItem(this.key, email.trim().toLowerCase());
  }

  clear(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    sessionStorage.removeItem(this.key);
  }
}
