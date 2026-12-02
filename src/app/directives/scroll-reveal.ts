import {
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollReveal]',
})
export class ScrollRevealDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly revealDelay = input<number>(0);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const node = this.el.nativeElement;
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
        node.classList.add('reveal-visible');
        return;
      }

      node.classList.add('reveal-ready');
      const delay = this.revealDelay();
      if (delay > 0) {
        node.style.transitionDelay = `${delay}ms`;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('reveal-visible');
              observer.unobserve(node);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
      );

      observer.observe(node);
    });
  }
}
