import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.component.html',
})
export class LegalNotice {
  protected readonly title: string;
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);

  constructor() {
    const title = inject(ActivatedRoute).snapshot.data['pageHeading'];
    if (typeof title !== 'string') {
      throw new Error('A legal page heading must be configured on its route.');
    }

    this.title = title;
    this.setPageMetadata(title);
  }

  private setPageMetadata(title: string): void {
    const pageUrl = new URL(
      this.document.location.pathname,
      this.document.location.origin,
    ).href;
    const description = `${title} information for Market Watch. This page is pending approved legal copy.`;

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    this.meta.updateTag({ property: 'og:title', content: `${title} | Market Watch` });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: pageUrl });

    let canonical = this.document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = pageUrl;
  }
}
