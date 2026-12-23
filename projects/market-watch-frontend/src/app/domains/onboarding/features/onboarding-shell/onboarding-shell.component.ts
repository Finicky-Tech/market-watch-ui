import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-onboarding-shell',
  imports: [RouterLink],
  templateUrl: './onboarding-shell.component.html',
})
export class OnboardingShell {
  private readonly route = inject(ActivatedRoute);

  protected readonly title =
    (this.route.snapshot.data['title'] as string | undefined) ?? 'Continue onboarding';
}
