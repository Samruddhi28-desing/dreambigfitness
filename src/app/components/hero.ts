import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO, HERO_MEDIA } from '../data/gym-content';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <section
      id="home"
      class="relative min-h-[92vh] lg:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#111111]"
    >
      <!-- Real Gym Floor Background -->
      <img
        [src]="heroMedia.image"
        [alt]="heroMedia.alt"
        referrerpolicy="no-referrer"
        fetchpriority="high"
        class="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      <!-- High-Contrast Dark Overlay & Subtle Maroon/Orange Brand Glow -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/80 to-[#111111]/55"
        aria-hidden="true"
      ></div>
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/60"
        aria-hidden="true"
      ></div>
      <div
        class="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#7A1F1F]/25 blur-[110px] pointer-events-none"
        aria-hidden="true"
      ></div>
      <div
        class="absolute top-1/4 right-1/4 w-[320px] h-[320px] rounded-full bg-[#E85D04]/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      ></div>

      <!-- Content Container -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="max-w-3xl">
          <!-- Quiet Location Kicker (Unboxed text) -->
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#B8B8B8] mb-5">
            <span class="text-[#E85D04] font-semibold">DreamBig Fitness</span>
            <span aria-hidden="true">·</span>
            <span>{{ business.locationShort }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-[#36B0C0]">4.9 ★ Google Rated</span>
          </div>

          <!-- Bold Fitness Headline -->
          <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] font-bold uppercase tracking-tight leading-[0.98] text-white">
            DREAM <span class="text-[#E85D04]">BIG.</span><br />
            TRAIN <span class="text-white">HARD.</span><br />
            BECOME <span class="text-[#E85D04]">STRONGER.</span>
          </h1>

          <!-- Supporting Copy -->
          <p class="mt-6 text-lg sm:text-xl text-[#B8B8B8] max-w-xl leading-relaxed">
            Your strength. Your journey. Your transformation.
          </p>

          <!-- Primary & Secondary CTAs -->
          <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#contact"
              (click)="onJoinClick($event)"
              class="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-base font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>JOIN NOW</span>
              <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">arrow_forward</mat-icon>
            </a>

            <a
              href="#programs"
              class="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#181818]/90 hover:bg-[#222222] border border-white/20 hover:border-[#E85D04] text-white font-display text-base font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>EXPLORE PROGRAMS</span>
              <mat-icon class="!text-[19px] !w-[19px] !h-[19px] text-[#E85D04]">fitness_center</mat-icon>
            </a>
          </div>

          <!-- Clean Opening Hours Strip -->
          <div class="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm">
            <div class="flex items-center gap-2.5">
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#E85D04]">schedule</mat-icon>
              <span class="text-white font-medium">{{ business.hours.morningLabel }}:</span>
              <span class="text-[#B8B8B8] tabular-nums">{{ business.hours.morningTime }}</span>
            </div>
            <div class="hidden sm:block w-px h-4 bg-white/15" aria-hidden="true"></div>
            <div class="flex items-center gap-2.5">
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#E85D04]">nights_stay</mat-icon>
              <span class="text-white font-medium">{{ business.hours.eveningLabel }}:</span>
              <span class="text-[#B8B8B8] tabular-nums">{{ business.hours.eveningTime }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  readonly business = BUSINESS_INFO;
  readonly heroMedia = HERO_MEDIA;
  readonly joinRequested = output<void>();

  onJoinClick(event: Event): void {
    event.preventDefault();
    this.joinRequested.emit();
  }
}
