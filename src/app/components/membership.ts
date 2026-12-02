import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  BUSINESS_INFO,
  FEMALE_PLANS,
  MALE_PLANS,
  MEMBERSHIP_EFFECTIVE_DATE,
  MembershipPlan,
} from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-membership',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  template: `
    <section
      id="membership"
      class="relative py-20 lg:py-28 bg-[#111111] border-t border-white/5 overflow-hidden"
    >
      <!-- Subtle Deep Maroon Glow -->
      <div
        class="absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-[#7A1F1F]/20 blur-[130px] pointer-events-none"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header + Male/Female Segmented Switch -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" appScrollReveal>
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
              Gym Membership Packages · {{ effectiveDate }}
            </p>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              FIND THE RIGHT <span class="text-[#E85D04]">FITNESS PLAN</span> FOR YOU
            </h2>
            <p class="mt-3 text-base text-[#B8B8B8] leading-relaxed">
              Official DreamBig Fitness membership packages with transparent discounts across 1, 3, 6, and 12-month durations.
            </p>
          </div>

          <!-- Category Toggle -->
          <div
            class="inline-flex items-center p-1.5 rounded-xl bg-[#222222] border border-white/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Membership category"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedCategory() === 'male'"
              (click)="selectedCategory.set('male')"
              class="px-5 py-2.5 text-sm font-display font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="selectedCategory() === 'male' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              Male Packages
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedCategory() === 'female'"
              (click)="selectedCategory.set('female')"
              class="px-5 py-2.5 text-sm font-display font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="selectedCategory() === 'female' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              Female Packages
            </button>
          </div>
        </div>

        <!-- 4 Plan Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" appScrollReveal [revealDelay]="80">
          @for (plan of activePlans(); track plan.duration) {
            <article
              class="rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 border"
              [class]="
                plan.isPopular
                  ? 'bg-gradient-to-b from-[#7A1F1F]/35 to-[#222222] border-[#E85D04]'
                  : 'bg-[#222222] border-white/10 hover:border-[#E85D04]/60'
              "
            >
              <div>
                <div class="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider">
                  <span class="text-[#36B0C0]">{{ selectedCategory() === 'male' ? 'Male' : 'Female' }} Plan</span>
                  <span class="text-[#E85D04] tabular-nums">{{ plan.discount }}</span>
                </div>

                <h3 class="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  {{ plan.duration }}
                </h3>

                <div class="mt-5 pt-5 border-t border-white/10">
                  <div class="text-sm text-[#B8B8B8] line-through tabular-nums">
                    Original ₹{{ plan.originalPrice.toLocaleString('en-IN') }}
                  </div>
                  <div class="mt-1 font-display text-4xl font-bold text-white tabular-nums">
                    ₹{{ plan.newPrice.toLocaleString('en-IN') }}
                  </div>
                  <p class="mt-1.5 text-xs text-[#B8B8B8]">
                    @if (plan.isPopular) {
                      Best value annual package
                    } @else {
                      Full gym floor &amp; batch access
                    }
                  </p>
                </div>
              </div>

              <div class="mt-7">
                <button
                  type="button"
                  (click)="onSelectPlan(plan)"
                  class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  [class]="
                    plan.isPopular
                      ? 'bg-[#E85D04] hover:bg-[#cf5103] text-white'
                      : 'bg-[#181818] hover:bg-[#E85D04] text-white border border-white/15 hover:border-[#E85D04]'
                  "
                >
                  <span>ENQUIRE NOW</span>
                  <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">arrow_forward</mat-icon>
                </button>
              </div>
            </article>
          }
        </div>

        <!-- Secondary Call Strip -->
        <div
          class="mt-10 p-6 sm:p-7 rounded-xl bg-[#181818] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-5"
          appScrollReveal
          [revealDelay]="120"
        >
          <div>
            <p class="font-display text-xl font-bold uppercase text-white">
              Need help choosing a batch or package?
            </p>
            <p class="text-sm text-[#B8B8B8] mt-1">
              Contact DreamBig Fitness directly to confirm batch availability and current offers.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
              [href]="business.phones[0].href"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">call</mat-icon>
              <span>CALL US</span>
            </a>
            <a
              [href]="business.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#222222] hover:bg-[#2a2a2a] border border-white/15 hover:border-[#36B0C0] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#36B0C0]">chat</mat-icon>
              <span>WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Membership {
  readonly business = BUSINESS_INFO;
  readonly effectiveDate = MEMBERSHIP_EFFECTIVE_DATE;
  readonly selectedCategory = signal<'male' | 'female'>('male');

  readonly activePlans = computed(() =>
    this.selectedCategory() === 'male' ? MALE_PLANS : FEMALE_PLANS,
  );

  readonly planSelected = output<string>();

  onSelectPlan(plan: MembershipPlan): void {
    const label = this.selectedCategory() === 'male' ? 'Male' : 'Female';
    this.planSelected.emit(`${label} Membership — ${plan.duration} (₹${plan.newPrice.toLocaleString('en-IN')})`);
  }
}
