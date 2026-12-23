import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';

@Service()
export class PlanOfferSession {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly key = 'market-watch:plan-offer-pending';

  markAvailable(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    sessionStorage.setItem(this.key, 'true');
  }

  consume(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    const isAvailable = sessionStorage.getItem(this.key) === 'true';
    sessionStorage.removeItem(this.key);
    return isAvailable;
  }
}
