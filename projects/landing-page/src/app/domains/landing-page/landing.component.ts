import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import {
  FEATURES,
  FREQUENTLY_ASKED_QUESTIONS,
  HOW_IT_WORKS_STEPS,
  LAST_UPDATED,
  PRICE_TRUST_POINTS,
} from './landing-content';
import { SiteFooter } from './ui/site-footer/site-footer.component';
import { SiteHeader } from './ui/site-header/site-header.component';

const PAGE_TITLE = 'Market Watch: Nigerian Food Prices and Market Shopping Lists';
const PAGE_DESCRIPTION =
  'Plan your market shopping, see food prices in mudu, paint and basket, and confirm what you pay. Create a free Market Watch account today.';

@Component({
  selector: 'app-landing',
  imports: [SiteHeader, SiteFooter],
  templateUrl: './landing.component.html',
})
export class Landing {
  protected readonly title = 'Know what food costs before you leave for the market';
  protected readonly signUpUrl = new URL('/auth/signup', environment.marketWatchAppOrigin)
    .href;
  protected readonly howItWorksSteps = HOW_IT_WORKS_STEPS;
  protected readonly features = FEATURES;
  protected readonly trustPoints = PRICE_TRUST_POINTS;
  protected readonly faqs = FREQUENTLY_ASKED_QUESTIONS;

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly meta = inject(Meta);
  private readonly pageTitle = inject(Title);
  private structuredDataScript?: HTMLScriptElement;

  constructor() {
    this.setPageMetadata();
    this.destroyRef.onDestroy(() => this.structuredDataScript?.remove());
  }

  protected focusSection(sectionId: string): void {
    const target = this.document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const window = this.document.defaultView;
    if (window) {
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    } else {
      target.focus();
    }
  }

  private setPageMetadata(): void {
    this.pageTitle.setTitle(PAGE_TITLE);
    this.meta.updateTag({ name: 'description', content: PAGE_DESCRIPTION });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: 'en_NG' });
    this.meta.updateTag({ property: 'og:title', content: PAGE_TITLE });
    this.meta.updateTag({ property: 'og:description', content: PAGE_DESCRIPTION });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    const siteOrigin = this.document.location?.origin;
    if (!siteOrigin) {
      return;
    }

    const canonicalUrl = new URL('/', siteOrigin).href;
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.setCanonicalUrl(canonicalUrl);
    this.addStructuredData(siteOrigin);
  }

  private setCanonicalUrl(canonicalUrl: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;
  }

  private addStructuredData(siteOrigin: string): void {
    const organizationId = `${siteOrigin}/#organization`;
    const websiteId = `${siteOrigin}/#website`;
    const faqStructuredData = {
      '@type': 'FAQPage',
      mainEntity: FREQUENTLY_ASKED_QUESTIONS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })),
    };
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: 'Finicky Technologies Ltd',
          url: `${siteOrigin}/`,
        },
        {
          '@type': 'WebSite',
          '@id': websiteId,
          name: 'Market Watch',
          url: `${siteOrigin}/`,
          inLanguage: 'en-NG',
          publisher: { '@id': organizationId },
        },
        {
          '@type': 'WebPage',
          '@id': `${siteOrigin}/#webpage`,
          url: `${siteOrigin}/`,
          name: PAGE_TITLE,
          isPartOf: { '@id': websiteId },
          dateModified: LAST_UPDATED.iso,
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Market Watch',
          description:
            'A food expense tracker for Nigerian households. It allows users plan and organise their market shopping trips as well as monitor prices for food they buy regularly.',
          applicationCategory: 'ShoppingApplication',
          operatingSystem: 'Any (web browser)',
          url: environment.marketWatchAppOrigin,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' },
          publisher: { '@id': organizationId },
        },
        faqStructuredData,
      ],
    };

    this.structuredDataScript = this.document.createElement('script');
    this.structuredDataScript.type = 'application/ld+json';
    this.structuredDataScript.textContent = JSON.stringify(structuredData);
    this.document.head.appendChild(this.structuredDataScript);
  }
}
