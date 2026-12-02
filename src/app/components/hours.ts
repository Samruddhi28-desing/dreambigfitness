import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-hours',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section class="py-16 lg:py-20 bg-[#111111] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" appScrollReveal>
        <div class="rounded-2xl bg-[#181818] border border-white/10 p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-lg">
            <div class="flex items-center gap-2.5 text-[#E85D04] mb-3">
              <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">schedule</mat-icon>
              <span class="text-xs font-semibold uppercase tracking-[0.18em]">Opening Hours</span>
            </div>
            <h2 class="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              TRAIN ON YOUR <span class="text-[#E85D04]">SCHEDULE</span>
            </h2>
            <p class="mt-2.5 text-sm sm:text-base text-[#B8B8B8]">
              Two dedicated training windows every day so you can fit your workout around work or college.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 shrink-0">
            <div class="bg-[#222222] border border-white/10 rounded-xl px-6 py-5">
              <div class="flex items-center gap-2 text-white font-display text-lg font-semibold uppercase tracking-wide">
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px] text-[#E85D04]">wb_sunny</mat-icon>
                <span>{{ business.hours.morningLabel }}</span>
              </div>
              <p class="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#E85D04] tabular-nums">
                {{ business.hours.morningTime }}
              </p>
            </div>

            <div class="bg-[#222222] border border-white/10 rounded-xl px-6 py-5">
              <div class="flex items-center gap-2 text-white font-display text-lg font-semibold uppercase tracking-wide">
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px] text-[#E85D04]">nights_stay</mat-icon>
                <span>{{ business.hours.eveningLabel }}</span>
              </div>
              <p class="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#E85D04] tabular-nums">
                {{ business.hours.eveningTime }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hours {
  readonly business = BUSINESS_INFO;
}
