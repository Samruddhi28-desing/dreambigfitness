import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO, REVIEWS_DATA } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-reviews',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section id="reviews" class="py-20 lg:py-28 bg-[#181818] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center" appScrollReveal>
          <!-- Left: Verified Rating Summary -->
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
              Google Reviews &amp; Trust
            </p>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              WHAT OUR <span class="text-[#E85D04]">MEMBERS SAY</span>
            </h2>
            <p class="mt-4 text-base text-[#B8B8B8] leading-relaxed">
              Trusted and highly rated by the DreamBig Fitness community.
            </p>

            <!-- Rating Block -->
            <div class="mt-8 p-6 bg-[#222222] border border-white/10 rounded-xl inline-flex flex-col sm:flex-row sm:items-center gap-5 w-full sm:w-auto">
              <div>
                <div class="font-display text-5xl font-bold text-white leading-none tabular-nums">
                  {{ reviews.ratingValue }}
                  <span class="text-2xl text-[#B8B8B8]">/ {{ reviews.ratingMax }}</span>
                </div>
                <div class="mt-2 flex items-center gap-0.5 text-[#E85D04]" aria-label="Rated 4.9 out of 5 stars">
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">star</mat-icon>
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">star</mat-icon>
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">star</mat-icon>
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">star</mat-icon>
                  <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">star</mat-icon>
                </div>
              </div>

              <div class="sm:border-l sm:border-white/10 sm:pl-5">
                <p class="font-display text-2xl font-bold text-white tabular-nums">
                  {{ reviews.totalRatings }} Ratings
                </p>
                <p class="text-xs text-[#B8B8B8] mt-1">
                  Public Google Business Rating
                </p>
              </div>
            </div>

            <div class="mt-7">
              <a
                [href]="business.googleReviewsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-sm font-semibold tracking-wider uppercase rounded-lg transition-colors whitespace-nowrap"
              >
                <span>SEE MORE GOOGLE REVIEWS</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">open_in_new</mat-icon>
              </a>
            </div>
          </div>

          <!-- Right: Authentic Public Review & Confirmed Highlights -->
          <div class="lg:col-span-7 space-y-6">
            <!-- Featured Public Google Review -->
            <blockquote class="bg-[#222222] border border-white/10 rounded-xl p-7 sm:p-9">
              <div class="flex items-center justify-between gap-4 mb-5">
                <div class="w-10 h-1 bg-[#E85D04]" aria-hidden="true"></div>
                <div class="flex items-center gap-0.5 text-[#E85D04]" aria-hidden="true">
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">star</mat-icon>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">star</mat-icon>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">star</mat-icon>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">star</mat-icon>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">star</mat-icon>
                </div>
              </div>

              <p class="text-xl sm:text-2xl font-medium text-white leading-relaxed">
                “{{ reviews.featuredQuote }}”
              </p>

              <footer class="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#B8B8B8]">
                <span>{{ reviews.featuredSource }}</span>
                <span class="text-[#36B0C0] font-medium">Public Google Review</span>
              </footer>
            </blockquote>

            <!-- Key Review Themes -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              @for (item of reviews.highlights; track item.label) {
                <div class="bg-[#222222] border border-white/10 rounded-xl p-5">
                  <div class="flex items-center gap-2 text-[#E85D04] mb-2">
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">check_circle</mat-icon>
                    <span class="font-display text-sm font-bold uppercase tracking-wide text-white">
                      {{ item.label }}
                    </span>
                  </div>
                  <p class="text-xs text-[#B8B8B8]">
                    {{ item.detail }}
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Reviews {
  readonly business = BUSINESS_INFO;
  readonly reviews = REVIEWS_DATA;
}
