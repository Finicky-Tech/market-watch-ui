import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Component, ElementRef, input, output, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-site-header',
  imports: [CdkTrapFocus],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeader {
  readonly signUpUrl = input.required<string>();
  readonly sectionNavigate = output<string>();

  protected readonly menuOpen = signal(false);
  protected readonly menuTrigger =
    viewChild<ElementRef<HTMLButtonElement>>('menuTrigger');

  protected openMenu(): void {
    this.menuOpen.set(true);
  }

  protected closeMenu(restoreFocus = true): void {
    this.menuOpen.set(false);

    if (restoreFocus) {
      this.menuTrigger()?.nativeElement.focus();
    }
  }

  protected navigateToSection(sectionId: string): void {
    this.menuOpen.set(false);
    this.sectionNavigate.emit(sectionId);
  }
}
