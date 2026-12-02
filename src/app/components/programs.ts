import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PROGRAMS, ProgramItem } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-programs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section id="programs" class="py-20 lg:py-28 bg-[#181818] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16" appScrollReveal>
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
              Training &amp; Programs
            </p>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              PROGRAMS FOR EVERY <span class="text-[#E85D04]">FITNESS GOAL</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base text-[#B8B8B8] max-w-md leading-relaxed">
            Train across dedicated strength, cardio, Zumba, yoga, and body composition zones inside our Sanaswadi facility.
          </p>
        </div>

        <!-- Program Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          @for (program of programs; track program.id; let i = $index) {
            <article
              appScrollReveal
              [revealDelay]="i * 60"
              class="group bg-[#222222] border border-white/10 hover:border-[#E85D04]/60 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1"
            >
              <!-- Image Container -->
              <div class="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                <img
                  [src]="program.image"
                  [alt]="program.imageAlt"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent opacity-80"
                  aria-hidden="true"
                ></div>
              </div>

              <!-- Card Content -->
              <div class="p-6 flex flex-col flex-1">
                <p class="text-xs font-semibold uppercase tracking-wider text-[#36B0C0] mb-1.5">
                  {{ program.category }}
                </p>
                <h3 class="font-display text-2xl font-bold uppercase tracking-tight text-white">
                  {{ program.title }}
                </h3>
                <p class="mt-2.5 text-sm text-[#B8B8B8] leading-relaxed flex-1">
                  {{ program.description }}
                </p>

                <div class="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    (click)="onEnquire(program)"
                    class="inline-flex items-center gap-2 text-sm font-display font-semibold uppercase tracking-wider text-[#E85D04] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>ENQUIRE ABOUT THIS PROGRAM</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] transition-transform duration-200 group-hover:translate-x-1">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Programs {
  readonly programs = PROGRAMS;
  readonly programSelected = output<string>();

  onEnquire(program: ProgramItem): void {
    this.programSelected.emit(program.goalValue);
  }
}
