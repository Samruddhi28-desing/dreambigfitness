import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { WHY_CHOOSE_ITEMS } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-why-choose',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section id="why-dreambig" class="py-20 lg:py-28 bg-[#111111] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 lg:mb-16" appScrollReveal>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
            Why DreamBig
          </p>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
            BUILT FOR <span class="text-[#E85D04]">CONSISTENT</span> TRAINING
          </h2>
          <p class="mt-4 text-base text-[#B8B8B8] leading-relaxed">
            Every detail at DreamBig Fitness — from equipment upkeep and clean locker rooms to a supportive floor team — is focused on keeping your routine steady.
          </p>
        </div>

        <!-- 4 Feature Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          @for (item of items; track item.id; let i = $index) {
            <article
              appScrollReveal
              [revealDelay]="i * 75"
              class="group bg-[#222222] border border-white/10 hover:border-[#E85D04]/60 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col sm:flex-row items-stretch"
            >
              @if (item.image) {
                <div class="sm:w-44 lg:w-48 h-48 sm:h-auto shrink-0 overflow-hidden bg-[#181818]">
                  <img
                    [src]="item.image"
                    [alt]="item.imageAlt || item.title"
                    referrerpolicy="no-referrer"
                    loading="lazy"
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              }
              <div class="p-6 flex flex-col justify-center flex-1">
                <div class="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#181818] border border-white/10 text-[#E85D04] mb-4">
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">{{ item.icon }}</mat-icon>
                </div>
                <h3 class="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {{ item.title }}
                </h3>
                <p class="mt-2 text-sm text-[#B8B8B8] leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class WhyChoose {
  readonly items = WHY_CHOOSE_ITEMS;
}
