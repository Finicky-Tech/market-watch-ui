import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-plan-offer',
  templateUrl: './plan-offer.component.html',
})
export class PlanOffer {
  private readonly router = inject(Router);

  protected continueWithFree(): void {
    void this.router.navigate(['/dashboard']);
  }
}
