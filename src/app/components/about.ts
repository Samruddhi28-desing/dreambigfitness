import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ABOUT_MEDIA, BUSINESS_INFO } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section id="about" class="py-20 lg:py-28 bg-[#181818] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch" appScrollReveal>
          <!-- Left: Real Gym Photo with Interior / Exterior Switch -->
          <div class="lg:col-span-6 flex flex-col">
            <div class="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden bg-[#222222] border border-white/10 group">
              <img
                [src]="showExterior() ? media.secondaryImage : media.primaryImage"
                [alt]="showExterior() ? media.secondaryAlt : media.primaryAlt"
                referrerpolicy="no-referrer"
                loading="lazy"
                class="w-full h-full lg:h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent"
                aria-hidden="true"
              ></div>

              <!-- Photo View Toggle (Functional Segmented Control) -->
              <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                <p class="text-xs sm:text-sm font-medium text-white/90">
                  {{ showExterior() ? 'Mayuri Residency · 3rd Floor Building View' : 'DreamBig Fitness · Gym Entrance & Zumba Section' }}
                </p>
                <div class="inline-flex items-center p-1 rounded-lg bg-[#111111]/90 border border-white/15">
                  <button
                    type="button"
                    (click)="showExterior.set(false)"
                    class="px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    [class]="!showExterior() ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
                  >
                    Entrance
                  </button>
                  <button
                    type="button"
                    (click)="showExterior.set(true)"
                    class="px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    [class]="showExterior() ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
                  >
                    Building
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: About Content -->
          <div class="lg:col-span-6 flex flex-col justify-center">
            <div class="w-14 h-1 bg-[#E85D04] mb-5" aria-hidden="true"></div>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
              About DreamBig Fitness
            </p>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white leading-[1.04]">
              YOUR FITNESS JOURNEY <span class="text-[#E85D04]">STARTS HERE.</span>
            </h2>

            <p class="mt-6 text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
              Located on the 3rd Floor of Mayuri Residency in Ramnagar, Sanaswadi, DreamBig Fitness is built for members who value consistency, clean training spaces, and supportive guidance.
            </p>
            <p class="mt-4 text-base text-[#B8B8B8] leading-relaxed">
              From strength and weight training to dedicated cardio, Zumba, yoga sessions, and body composition checkups, every zone is designed to help you show up daily and progress safely toward your goals.
            </p>

            <!-- Verified Location & Hours Summary -->
            <div class="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E85D04] mb-2">
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">location_on</mat-icon>
                  <span>Location</span>
                </div>
                <p class="text-sm text-white font-medium leading-relaxed">
                  {{ business.addressLine1 }}<br />
                  {{ business.addressLine2 }}<br />
                  {{ business.addressLine3 }}
                </p>
              </div>

              <div>
                <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#36B0C0] mb-2">
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">schedule</mat-icon>
                  <span>Daily Batches</span>
                </div>
                <p class="text-sm text-white leading-relaxed tabular-nums">
                  <span class="text-[#B8B8B8]">Morning:</span> {{ business.hours.morningTime }}<br />
                  <span class="text-[#B8B8B8]">Evening:</span> {{ business.hours.eveningTime }}
                </p>
              </div>
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a
                [href]="business.googleMapsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-3 bg-[#222222] hover:bg-[#2a2a2a] border border-white/15 hover:border-[#E85D04] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#E85D04]">directions</mat-icon>
                <span>GET DIRECTIONS</span>
              </a>
              <a
                href="#membership"
                class="inline-flex items-center gap-2 text-sm font-semibold text-[#E85D04] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>View Membership Plans</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  readonly business = BUSINESS_INFO;
  readonly media = ABOUT_MEDIA;
  readonly showExterior = signal(false);
}
