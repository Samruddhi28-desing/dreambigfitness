import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE_MEDIA } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollRevealDirective],
  template: `
    <section class="relative py-20 lg:py-28 bg-[#111111] border-t border-white/5 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Main Cinematic Banner -->
        <div
          appScrollReveal
          class="relative rounded-2xl overflow-hidden border border-white/10 bg-[#181818] min-h-[420px] lg:min-h-[500px] flex items-end"
        >
          <img
            [src]="media.mainImage"
            [alt]="media.mainAlt"
            referrerpolicy="no-referrer"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/65 to-[#111111]/25"
            aria-hidden="true"
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/45 to-transparent"
            aria-hidden="true"
          ></div>

          <div class="relative z-10 p-7 sm:p-10 lg:p-14 max-w-2xl">
            <div class="w-12 h-1 bg-[#E85D04] mb-5" aria-hidden="true"></div>
            <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.98]">
              SHOW UP.<br />
              PUT IN THE <span class="text-[#E85D04]">WORK.</span><br />
              BUILD YOUR STRENGTH.
            </h2>
            <p class="mt-5 text-base sm:text-lg text-[#B8B8B8] leading-relaxed max-w-lg">
              Mirrored turf lanes, dedicated cardio bays, and an experienced coaching team working alongside you every morning and evening.
            </p>
          </div>
        </div>

        <!-- Secondary Duo Grid -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6" appScrollReveal [revealDelay]="100">
          <div class="relative rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-[#222222] group">
            <img
              [src]="media.actionImage"
              [alt]="media.actionAlt"
              referrerpolicy="no-referrer"
              loading="lazy"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/25 to-transparent"
              aria-hidden="true"
            ></div>
            <div class="absolute bottom-5 left-6 right-6">
              <p class="text-xs font-semibold uppercase tracking-wider text-[#E85D04]">
                Cardio &amp; Endurance
              </p>
              <p class="font-display text-xl sm:text-2xl font-bold uppercase text-white mt-1">
                Focused Training Sessions
              </p>
            </div>
          </div>

          <div class="relative rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-[#222222] group">
            <img
              [src]="media.teamImage"
              [alt]="media.teamAlt"
              referrerpolicy="no-referrer"
              loading="lazy"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/25 to-transparent"
              aria-hidden="true"
            ></div>
            <div class="absolute bottom-5 left-6 right-6">
              <p class="text-xs font-semibold uppercase tracking-wider text-[#36B0C0]">
                Supportive Staff
              </p>
              <p class="font-display text-xl sm:text-2xl font-bold uppercase text-white mt-1">
                The DreamBig Coaching Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Experience {
  readonly media = EXPERIENCE_MEDIA;
}
