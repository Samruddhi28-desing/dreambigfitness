import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/gym-content';
import { ScrollRevealDirective } from '../directives/scroll-reveal';

type GalleryCategory = 'all' | 'floor' | 'classes' | 'community';

@Component({
  selector: 'app-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ScrollRevealDirective],
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
    '(document:keydown.arrowLeft)': 'onPrevKey()',
    '(document:keydown.arrowRight)': 'onNextKey()',
  },
  template: `
    <section id="gallery" class="py-20 lg:py-28 bg-[#181818] border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header & Filter Tabs -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12" appScrollReveal>
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85D04] mb-3">
              Inside DreamBig Fitness
            </p>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              REAL SPACES. <span class="text-[#E85D04]">REAL ENERGY.</span>
            </h2>
          </div>

          <div
            class="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#111111] border border-white/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Gallery categories"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === 'all'"
              (click)="activeFilter.set('all')"
              class="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="activeFilter() === 'all' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === 'floor'"
              (click)="activeFilter.set('floor')"
              class="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="activeFilter() === 'floor' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              Gym Floor
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === 'classes'"
              (click)="activeFilter.set('classes')"
              class="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="activeFilter() === 'classes' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              Zumba &amp; Yoga
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === 'community'"
              (click)="activeFilter.set('community')"
              class="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              [class]="activeFilter() === 'community' ? 'bg-[#E85D04] text-white' : 'text-[#B8B8B8] hover:text-white'"
            >
              Community &amp; Team
            </button>
          </div>
        </div>

        <!-- Asymmetric Desktop / Clean Responsive Mobile Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[230px] gap-4 grid-flow-dense">
          @for (photo of filteredPhotos(); track photo.id) {
            <button
              type="button"
              (click)="openLightbox(photo)"
              [class]="'group relative rounded-xl overflow-hidden bg-[#222222] border border-white/10 hover:border-[#E85D04]/70 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E85D04] ' + photo.spanClass"
              [attr.aria-label]="'View photo: ' + photo.caption"
            >
              <img
                [src]="photo.src"
                [alt]="photo.alt"
                referrerpolicy="no-referrer"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                aria-hidden="true"
              ></div>
              <div class="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                <span class="text-sm font-medium text-white truncate">
                  {{ photo.caption }}
                </span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-[#E85D04] shrink-0">zoom_in</mat-icon>
              </div>
            </button>
          }
        </div>
      </div>

      <!-- Lightbox Modal -->
      @if (activePhoto(); as current) {
        <div
          class="fixed inset-0 z-50 bg-[#111111]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="current.caption"
        >
          <button
            type="button"
            (click)="closeLightbox()"
            aria-label="Close photo preview backdrop"
            class="absolute inset-0 w-full h-full cursor-default"
          ></button>

          <div class="relative z-10 max-w-5xl w-full flex flex-col items-center">
            <div class="w-full flex items-center justify-between gap-4 mb-3">
              <p class="font-display text-lg sm:text-xl font-semibold uppercase tracking-wide text-white">
                {{ current.caption }}
              </p>
              <button
                type="button"
                (click)="closeLightbox()"
                aria-label="Close photo preview"
                class="w-10 h-10 rounded-lg bg-[#222222] border border-white/15 hover:border-[#E85D04] text-white inline-flex items-center justify-center cursor-pointer"
              >
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <div class="relative w-full max-h-[75vh] rounded-xl overflow-hidden bg-[#181818] border border-white/10 flex items-center justify-center">
              <img
                [src]="current.src"
                [alt]="current.alt"
                referrerpolicy="no-referrer"
                class="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>

            <div class="mt-4 flex items-center justify-between w-full">
              <button
                type="button"
                (click)="stepPhoto(-1)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#222222] border border-white/10 hover:border-[#E85D04] text-sm font-medium text-white cursor-pointer"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_left</mat-icon>
                <span>Previous</span>
              </button>
              <span class="text-xs text-[#B8B8B8] tabular-nums">
                {{ activeIndex() + 1 }} / {{ filteredPhotos().length }}
              </span>
              <button
                type="button"
                (click)="stepPhoto(1)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#222222] border border-white/10 hover:border-[#E85D04] text-sm font-medium text-white cursor-pointer"
              >
                <span>Next</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_right</mat-icon>
              </button>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class Gallery {
  readonly allPhotos = GALLERY_PHOTOS;
  readonly activeFilter = signal<GalleryCategory>('all');
  readonly activePhoto = signal<GalleryPhoto | null>(null);

  readonly filteredPhotos = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.allPhotos;
    }
    return this.allPhotos.filter((p) => p.category === filter);
  });

  readonly activeIndex = computed(() => {
    const current = this.activePhoto();
    if (!current) return -1;
    return this.filteredPhotos().findIndex((p) => p.id === current.id);
  });

  onEscapeKey(): void {
    if (this.activePhoto()) {
      this.closeLightbox();
    }
  }

  onPrevKey(): void {
    if (this.activePhoto()) {
      this.stepPhoto(-1);
    }
  }

  onNextKey(): void {
    if (this.activePhoto()) {
      this.stepPhoto(1);
    }
  }

  openLightbox(photo: GalleryPhoto): void {
    this.activePhoto.set(photo);
  }

  closeLightbox(): void {
    this.activePhoto.set(null);
  }

  stepPhoto(delta: number): void {
    const list = this.filteredPhotos();
    const idx = this.activeIndex();
    if (list.length === 0 || idx === -1) return;
    const nextIdx = (idx + delta + list.length) % list.length;
    this.activePhoto.set(list[nextIdx]);
  }
}
