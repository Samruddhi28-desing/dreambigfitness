import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BUSINESS_INFO } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule, ScrollRevealDirective],
  template: `
    <section id="contact" class="py-20 lg:py-28 bg-[#181818] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 lg:mb-14" appScrollReveal>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
            Contact &amp; Location
          </p>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
            VISIT <span class="text-[#E85D04]">DREAMBIG FITNESS</span> IN SANASWADI
          </h2>
          <p class="mt-3 text-base text-[#B8B8B8]">
            Stop by Mayuri Residency, call our front desk, or send an enquiry to start training.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <!-- Left: Contact Details + Quick Actions + Map -->
          <div class="lg:col-span-6 flex flex-col gap-6" appScrollReveal>
            <div class="bg-[#222222] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 class="font-display text-2xl font-bold uppercase text-white">
                  {{ business.name }}
                </h3>
                <p class="mt-2 text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                  {{ business.addressLine1 }}<br />
                  {{ business.addressLine2 }}<br />
                  {{ business.addressLine3 }}
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-white/10">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-[#E85D04] mb-2">
                    Phone Numbers
                  </p>
                  <div class="flex flex-col gap-1.5 text-sm sm:text-base font-medium tabular-nums">
                    @for (phone of business.phones; track phone.display) {
                      <a
                        [href]="phone.href"
                        class="text-white hover:text-[#E85D04] transition-colors inline-flex items-center gap-2"
                      >
                        <mat-icon class="!text-[17px] !w-[17px] !h-[17px] text-[#E85D04]">call</mat-icon>
                        <span>{{ phone.display }}</span>
                      </a>
                    }
                  </div>
                </div>

                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-[#36B0C0] mb-2">
                    Email
                  </p>
                  <a
                    [href]="business.emailHref"
                    class="text-sm sm:text-base text-white hover:text-[#E85D04] transition-colors inline-flex items-center gap-2 break-all"
                  >
                    <mat-icon class="!text-[17px] !w-[17px] !h-[17px] text-[#36B0C0] shrink-0">mail</mat-icon>
                    <span>{{ business.email }}</span>
                  </a>

                  <div class="mt-4">
                    <p class="text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1">
                      Opening Hours
                    </p>
                    <p class="text-xs sm:text-sm text-white tabular-nums">
                      Morning: {{ business.hours.morningTime }}<br />
                      Evening: {{ business.hours.eveningTime }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  [href]="business.phones[0].href"
                  class="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">call</mat-icon>
                  <span>CALL NOW</span>
                </a>
                <a
                  [href]="business.whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#181818] hover:bg-[#111111] border border-white/15 hover:border-[#36B0C0] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#36B0C0]">chat</mat-icon>
                  <span>WHATSAPP</span>
                </a>
                <a
                  [href]="business.googleMapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#181818] hover:bg-[#111111] border border-white/15 hover:border-[#E85D04] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#E85D04]">directions</mat-icon>
                  <span>GET DIRECTIONS</span>
                </a>
              </div>
            </div>

            <!-- Google Maps Embed -->
            <div class="flex-1 min-h-[250px] rounded-xl overflow-hidden border border-white/10 bg-[#222222]">
              <iframe
                title="DreamBig Fitness Location Map - Mayuri Residency, Sanaswadi"
                [src]="mapEmbedUrl"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                class="w-full h-full min-h-[250px] border-0"
                allowfullscreen
              ></iframe>
            </div>
          </div>

          <!-- Right: Frontend Enquiry Form -->
          <div class="lg:col-span-6" appScrollReveal [revealDelay]="80">
            <div class="h-full bg-[#222222] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              @if (!submitted()) {
                <div>
                  <h3 class="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                    START YOUR FITNESS <span class="text-[#E85D04]">ENQUIRY</span>
                  </h3>
                  <p class="mt-2 text-sm text-[#B8B8B8]">
                    Fill in your details below and our team will reach out regarding batches and membership options.
                  </p>

                  <form [formGroup]="enquiryForm" (ngSubmit)="onSubmit()" class="mt-6 space-y-4" novalidate>
                    <div>
                      <label for="fullName" class="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        formControlName="fullName"
                        placeholder="Enter your full name"
                        class="w-full px-4 py-3 rounded-lg bg-[#111111] border border-white/15 text-white placeholder-[#B8B8B8]/50 text-sm focus:outline-none focus:border-[#E85D04] transition-colors"
                      />
                      @if (showError('fullName')) {
                        <p class="mt-1 text-xs text-[#E85D04]">Please enter your full name.</p>
                      }
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label for="phone" class="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          formControlName="phone"
                          placeholder="+91 9XXXXXXXXX"
                          class="w-full px-4 py-3 rounded-lg bg-[#111111] border border-white/15 text-white placeholder-[#B8B8B8]/50 text-sm tabular-nums focus:outline-none focus:border-[#E85D04] transition-colors"
                        />
                        @if (showError('phone')) {
                          <p class="mt-1 text-xs text-[#E85D04]">Enter a valid 10-digit phone number.</p>
                        }
                      </div>

                      <div>
                        <label for="email" class="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1.5">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          formControlName="email"
                          placeholder="you@example.com"
                          class="w-full px-4 py-3 rounded-lg bg-[#111111] border border-white/15 text-white placeholder-[#B8B8B8]/50 text-sm focus:outline-none focus:border-[#E85D04] transition-colors"
                        />
                        @if (showError('email')) {
                          <p class="mt-1 text-xs text-[#E85D04]">Enter a valid email address.</p>
                        }
                      </div>
                    </div>

                    <div>
                      <label for="fitnessGoal" class="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1.5">
                        Fitness Goal *
                      </label>
                      <select
                        id="fitnessGoal"
                        formControlName="fitnessGoal"
                        class="w-full px-4 py-3 rounded-lg bg-[#111111] border border-white/15 text-white text-sm focus:outline-none focus:border-[#E85D04] transition-colors"
                      >
                        @for (goal of goalOptions; track goal) {
                          <option [value]="goal" class="bg-[#111111] text-white">{{ goal }}</option>
                        }
                      </select>
                    </div>

                    <div>
                      <label for="message" class="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8] mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows="4"
                        formControlName="message"
                        placeholder="Share preferred batch (Morning/Evening) or membership plan question..."
                        class="w-full px-4 py-3 rounded-lg bg-[#111111] border border-white/15 text-white placeholder-[#B8B8B8]/50 text-sm focus:outline-none focus:border-[#E85D04] transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      class="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-base font-semibold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer"
                    >
                      <span>START YOUR FITNESS JOURNEY</span>
                      <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">arrow_forward</mat-icon>
                    </button>
                  </form>
                </div>
              } @else {
                <!-- Frontend Confirmation State -->
                <div class="my-auto py-10 text-center space-y-5">
                  <div class="w-16 h-16 rounded-full bg-[#E85D04]/15 border border-[#E85D04] text-[#E85D04] mx-auto flex items-center justify-center">
                    <mat-icon class="!text-[32px] !w-[32px] !h-[32px]">check_circle</mat-icon>
                  </div>
                  <h3 class="font-display text-3xl font-bold uppercase text-white">
                    Thank you! We’ll get in touch with you soon.
                  </h3>
                  <p class="text-sm sm:text-base text-[#B8B8B8] max-w-md mx-auto leading-relaxed">
                    Your enquiry for <span class="text-white font-medium">{{ submittedGoal() }}</span> is ready. For instant confirmation, you can also send this directly on WhatsApp or call us.
                  </p>

                  <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      [href]="whatsAppEnquiryUrl()"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E85D04] hover:bg-[#cf5103] text-white font-display text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chat</mat-icon>
                      <span>SEND ON WHATSAPP</span>
                    </a>
                    <button
                      type="button"
                      (click)="resetForm()"
                      class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#181818] hover:bg-[#111111] border border-white/15 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">refresh</mat-icon>
                      <span>New Enquiry</span>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly sanitizer = inject(DomSanitizer);

  readonly business = BUSINESS_INFO;
  readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    BUSINESS_INFO.googleMapsEmbedUrl,
  );

  readonly preselectedGoal = input<string | null>(null);
  readonly preselectedNote = input<string | null>(null);

  readonly goalOptions = [
    'Strength & Muscle Gain',
    'Weight Loss & Cardio',
    'Zumba & Group Fitness',
    'Yoga & Flexibility',
    'General Fitness & Assessment',
    'Personal / Guided Training',
    'Membership Package Enquiry',
  ];

  readonly enquiryForm = new FormGroup({
    fullName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[0-9+\-\s()]{10,16}$/)],
    }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email] }),
    fitnessGoal: new FormControl(this.goalOptions[0], { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', { nonNullable: true }),
  });

  readonly submitted = signal(false);
  readonly submitAttempted = signal(false);
  readonly submittedGoal = signal('');

  readonly whatsAppEnquiryUrl = computed(() => {
    const val = this.enquiryForm.getRawValue();
    const text = `Hello DreamBig Fitness, my name is ${val.fullName}. Phone: ${val.phone}. Goal: ${val.fitnessGoal}. ${val.message ? 'Note: ' + val.message : ''}`;
    return `https://wa.me/919130979799?text=${encodeURIComponent(text.trim())}`;
  });

  constructor() {
    effect(() => {
      const goal = this.preselectedGoal();
      if (goal) {
        this.submitted.set(false);
        if (this.goalOptions.includes(goal)) {
          this.enquiryForm.controls.fitnessGoal.setValue(goal);
        } else {
          this.enquiryForm.controls.fitnessGoal.setValue('Membership Package Enquiry');
        }
      }
    });

    effect(() => {
      const note = this.preselectedNote();
      if (note) {
        this.submitted.set(false);
        this.enquiryForm.controls.message.setValue(`Enquiring about: ${note}`);
      }
    });
  }

  showError(controlName: 'fullName' | 'phone' | 'email'): boolean {
    const control = this.enquiryForm.controls[controlName];
    return control.invalid && (control.touched || this.submitAttempted());
  }

  onSubmit(): void {
    this.submitAttempted.set(true);
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      return;
    }
    this.submittedGoal.set(this.enquiryForm.controls.fitnessGoal.value);
    this.submitted.set(true);
  }

  resetForm(): void {
    this.submitted.set(false);
    this.submitAttempted.set(false);
    this.enquiryForm.reset({
      fullName: '',
      phone: '',
      email: '',
      fitnessGoal: this.goalOptions[0],
      message: '',
    });
  }
}
