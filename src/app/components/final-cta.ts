import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FINAL_CTA_MEDIA } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-final-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section class="relative py-24 lg:py-32 bg-[#111111] border-t border-white/5 overflow-hidden">
      <!-- Real Gym Backdrop -->
      <img
        [src]="media.image"
        [alt]="media.alt"
        referrerpolicy="no-referrer"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/85 to-[#7A1F1F]/65"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" appScrollReveal>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#E85D04] mb-4">
          DreamBig Fitness · Sanaswadi
        </p>
        <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white">
          READY TO <span class="text-[#E85D04]">DREAM BIG?</span>
        </h2>
        <p class="mt-5 text-base sm:text-xl text-[#B8B8B8] max-w-2xl mx-auto leading-relaxed">
          Your goals deserve commitment. Start your fitness journey with DreamBig Fitness.
        </p>

        <div class="mt-9 flex justify-center">
          <a
            href="#contact"
            (click)="onJoinClick($event)"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-base font-semibold uppercase tracking-wider rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md whitespace-nowrap"
          >
            <span>JOIN DREAMBIG FITNESS</span>
            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">arrow_forward</mat-icon>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class FinalCta {
  readonly media = FINAL_CTA_MEDIA;
  readonly joinRequested = output<void>();

  onJoinClick(event: Event): void {
    event.preventDefault();
    this.joinRequested.emit();
  }
}
