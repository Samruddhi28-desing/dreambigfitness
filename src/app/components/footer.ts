import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { BUSINESS_INFO, NAV_LINKS } from '../data/gym-content';
import { BrandMark } from './brand-mark';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, BrandMark],
  template: `
    <footer class="bg-[#111111] border-t border-white/10 pt-16 pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <!-- Brand & Description -->
          <div class="lg:col-span-4 space-y-4">
            <app-brand-mark href="#home" />
            <p class="text-sm text-[#B8B8B8] leading-relaxed max-w-sm">
              A clean, well-maintained fitness center in Sanaswadi offering strength training, cardio, Zumba, yoga, and guided support for your daily fitness goals.
            </p>
          </div>

          <!-- Quick Links -->
          <div class="lg:col-span-2">
            <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul class="space-y-2.5 text-sm text-[#B8B8B8]">
              @for (link of navLinks; track link.href) {
                <li>
                  <a [href]="link.href" class="hover:text-[#E85D04] transition-colors">
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Contact -->
          <div class="lg:col-span-3">
            <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact
            </h3>
            <div class="space-y-2.5 text-sm text-[#B8B8B8] tabular-nums">
              @for (phone of business.phones; track phone.display) {
                <div>
                  <a [href]="phone.href" class="hover:text-[#E85D04] transition-colors inline-flex items-center gap-2">
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-[#E85D04]">call</mat-icon>
                    <span>{{ phone.display }}</span>
                  </a>
                </div>
              }
              <div>
                <a [href]="business.emailHref" class="hover:text-[#E85D04] transition-colors inline-flex items-center gap-2 break-all">
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-[#36B0C0] shrink-0">mail</mat-icon>
                  <span>{{ business.email }}</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Address & Hours -->
          <div class="lg:col-span-3">
            <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Address &amp; Hours
            </h3>
            <p class="text-sm text-[#B8B8B8] leading-relaxed">
              {{ business.addressLine1 }}<br />
              {{ business.addressLine2 }}<br />
              {{ business.addressLine3 }}
            </p>
            <div class="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-[#B8B8B8] tabular-nums space-y-1">
              <p><span class="text-white font-medium">Morning:</span> {{ business.hours.morningTime }}</p>
              <p><span class="text-white font-medium">Evening:</span> {{ business.hours.eveningTime }}</p>
            </div>
          </div>
        </div>

        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B8B8]">
          <p>© 2026 DreamBig Fitness. All Rights Reserved.</p>
          <p>3rd Floor, Mayuri Residency, Sanaswadi, Maharashtra 412208</p>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly business = BUSINESS_INFO;
  readonly navLinks = NAV_LINKS;
}
