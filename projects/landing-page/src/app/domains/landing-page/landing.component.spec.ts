import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Landing } from './landing.component';

describe('Landing', () => {
  let fixture: ComponentFixture<Landing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should send account links to the configured app origin', () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('a'),
    ) as HTMLAnchorElement[];
    const signUpLinks = links.filter(
      (link) => link.textContent?.trim() === 'Create Free Account',
    );

    expect(signUpLinks.length).toBeGreaterThan(0);
    signUpLinks.forEach((link) => {
      expect(link.href).toBe(
        new URL('/auth/signup', environment.marketWatchAppOrigin).href,
      );
    });
  });

  it('should keep the account action in the mobile menu without a sign-in link', () => {
    const header = fixture.nativeElement.querySelector(
      'app-site-header',
    ) as HTMLElement;
    const menuButton = header.querySelector(
      'button[aria-label="Open menu"]',
    ) as HTMLButtonElement;

    expect(header.querySelector('a[href*="/auth/signin"]')).toBeNull();
    expect(header.querySelector('.ml-auto a')).toBeNull();

    menuButton.click();
    fixture.detectChanges();

    expect(
      header.querySelector('#mobile-menu a[href*="/auth/signup"]'),
    ).not.toBeNull();
  });

  it('should display the provided email, phone and WhatsApp contact links', () => {
    const company = fixture.nativeElement.querySelector(
      '[aria-labelledby="footer-company-heading"]',
    ) as HTMLElement;

    expect(company.querySelector('a[href="mailto:admin@finickytech.com"]')).not.toBeNull();
    expect(company.querySelector('a[href="tel:+2348105944734"]')).not.toBeNull();
    expect(company.querySelector('a[href="https://wa.me/2348105944734"]')).not.toBeNull();
    expect(company.textContent).not.toContain('Contact details will be added before launch.');
  });

  it('should render all landing sections and FAQ answers matching the structured data', () => {
    const sectionIds = [
      'top',
      'what-is-market-watch',
      'how-it-works',
      'features',
      'what-are-price-confirmations',
      'why-trust-the-prices',
      'faqs',
      'get-started',
    ];
    sectionIds.forEach((id) => {
      expect(fixture.nativeElement.querySelector(`#${id}`)).not.toBeNull();
    });
    expect(fixture.nativeElement.querySelector('#plans')).toBeNull();
    expect(fixture.nativeElement.querySelector('#faqs .max-w-3xl')).toBeNull();

    const detailsList = fixture.nativeElement.querySelectorAll(
      'details',
    ) as NodeListOf<HTMLDetailsElement>;
    const visibleFaqs = Array.from(detailsList).map((details) => ({
      question: details.querySelector('summary')?.textContent?.trim(),
      answer: details.querySelector('p')?.textContent?.trim(),
    }));
    const structuredData = document.head.querySelector(
      'script[type="application/ld+json"]',
    )?.textContent;
    const graph = JSON.parse(structuredData ?? '{}') as {
      '@graph': {
        '@type': string;
        mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
      }[];
    };
    const faqData = graph['@graph'].find((item) => item['@type'] === 'FAQPage');
    const structuredFaqs = faqData?.mainEntity?.map(({ name, acceptedAnswer }) => ({
      question: name,
      answer: acceptedAnswer.text,
    }));

    expect(
      visibleFaqs.find((faq) => faq.question === 'What is Market Watch?')?.answer,
    ).toBe(
      'Market Watch is a food expense tracker for Nigerian households. It allows users plan and organise their market shopping trips as well as monitor prices for food they buy regularly.',
    );
    expect(
      visibleFaqs.find((faq) => faq.question === 'What are price confirmations?')?.answer,
    ).toBe(
      'A price confirmation is a point in time record of price paid for a food item, in a specified quantity at a designated shopping location. Confirmations are how Market Watch learns what food really costs, market by market.',
    );
    expect(visibleFaqs).toEqual(structuredFaqs);
  });
});
