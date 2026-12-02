import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO, NAV_LINKS } from '../data/gym-content';
import { BrandMark } from './brand-mark';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, BrandMark],
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
  template: `
    <header
      class="fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b"
      [class]="scrolled() ? 'bg-[#111111]/95 backdrop-blur-md border-white/10 shadow-md' : 'bg-[#111111]/80 backdrop-blur-sm border-white/5'"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        <!-- Zone 1: Brand -->
        <app-brand-mark href="#home" />

        <!-- Zone 2: Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#B8B8B8]" aria-label="Primary">
          @for (link of navLinks; track link.href) {
            <a
              [href]="link.href"
              class="relative py-1 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#E85D04] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Zone 3: Primary Action + Mobile Hamburger -->
        <div class="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            (click)="onJoinClick($event)"
            class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-sm font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>JOIN NOW</span>
            <mat-icon class="!text-[17px] !w-[17px] !h-[17px] leading-none">arrow_forward</mat-icon>
          </a>

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
            class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#222222] border border-white/10 text-white hover:border-[#E85D04] transition-colors cursor-pointer"
          >
            <mat-icon>{{ mobileOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <div class="lg:hidden bg-[#111111] border-t border-white/10 px-4 py-5 space-y-2">
          <nav class="flex flex-col space-y-1" aria-label="Mobile Navigation">
            @for (link of navLinks; track link.href) {
              <a
                [href]="link.href"
                (click)="closeMobileMenu()"
                class="px-3 py-3 text-base font-medium text-white/90 hover:text-[#E85D04] hover:bg-[#181818] rounded-lg transition-colors"
              >
                {{ link.label }}
              </a>
            }
          </nav>
          <div class="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href="#contact"
              (click)="onMobileJoinClick($event)"
              class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-base font-semibold tracking-wider uppercase rounded-lg transition-colors"
            >
              <span>JOIN NOW</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
            </a>
            <div class="grid grid-cols-2 gap-2.5">
              <a
                [href]="business.phones[0].href"
                class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#222222] border border-white/10 text-white text-sm font-medium rounded-lg hover:border-[#E85D04]"
              >
                <mat-icon class="!text-[17px] !w-[17px] !h-[17px] text-[#E85D04]">call</mat-icon>
                <span>Call Gym</span>
              </a>
              <a
                [href]="business.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#222222] border border-white/10 text-white text-sm font-medium rounded-lg hover:border-[#36B0C0]"
              >
                <mat-icon class="!text-[17px] !w-[17px] !h-[17px] text-[#36B0C0]">chat</mat-icon>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      }
    </header>
  `,
})
export class Navbar {
  private readonly platformId = inject(PLATFORM_ID);

  readonly navLinks = NAV_LINKS;
  readonly business = BUSINESS_INFO;
  readonly mobileOpen = signal(false);
  readonly scrolled = signal(false);

  readonly joinRequested = output<void>();

  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 24);
    }
  }

  toggleMobileMenu(): void {
    this.mobileOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileOpen.set(false);
  }

  onJoinClick(event: Event): void {
    event.preventDefault();
    this.joinRequested.emit();
  }

  onMobileJoinClick(event: Event): void {
    event.preventDefault();
    this.closeMobileMenu();
    this.joinRequested.emit();
  }
}
