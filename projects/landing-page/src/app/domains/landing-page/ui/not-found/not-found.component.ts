import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-not-found',
  template: `
    <main class="grid min-h-screen place-items-center bg-canvas px-4 py-8 text-ink">
      <section aria-labelledby="not-found-heading" class="w-full max-w-2xl">
        <h1 id="not-found-heading" class="text-heading font-bold">Page not found</h1>
        <p class="mt-3 text-base text-ink-muted">
          The page you are looking for does not exist.
        </p>
        <a
          href="/"
          class="mt-4 inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-4 font-semibold text-on-brand"
        >
          Return to Market Watch
        </a>
      </section>
    </main>
  `,
})
export class NotFound implements OnInit {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  ngOnInit(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    this.document.head.querySelector('link[rel="canonical"]')?.remove();
  }
}
