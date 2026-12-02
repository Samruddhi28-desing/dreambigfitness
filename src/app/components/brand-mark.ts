import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="href()"
      class="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04] rounded-sm"
      aria-label="DreamBig Fitness Home"
    >
      <span
        class="inline-flex flex-col items-center justify-center shrink-0 select-none"
        aria-hidden="true"
      >
        <span
          class="w-9 h-9 rounded-full bg-gradient-to-br from-[#E85D04] to-[#7A1F1F] border border-white/25 flex items-center justify-center shadow-sm"
        >
          <span class="font-display text-[15px] font-bold tracking-tight text-white leading-none italic">
            DB
          </span>
        </span>
        <span
          class="-mt-1.5 px-1.5 py-[1px] bg-[#36B0C0] text-[#111111] text-[7px] font-bold tracking-[0.16em] uppercase leading-none rounded-[2px]"
        >
          FITNESS
        </span>
      </span>
      <span class="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
        Dream<span class="text-[#E85D04]">Big</span> Fitness
      </span>
    </a>
  `,
})
export class BrandMark {
  readonly href = input<string>('#home');
}
