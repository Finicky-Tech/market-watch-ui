import { Component, output } from '@angular/core';
import { LAST_UPDATED } from '../../landing-content';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.component.html',
})
export class SiteFooter {
  readonly sectionNavigate = output<string>();
  protected readonly lastUpdated = LAST_UPDATED.display;

  protected navigateToSection(sectionId: string): void {
    this.sectionNavigate.emit(sectionId);
  }
}
