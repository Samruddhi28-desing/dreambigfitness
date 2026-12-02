import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { About } from './components/about';
import { WhyChoose } from './components/why-choose';
import { Programs } from './components/programs';
import { Experience } from './components/experience';
import { Reviews } from './components/reviews';
import { Membership } from './components/membership';
import { Gallery } from './components/gallery';
import { Hours } from './components/hours';
import { Contact } from './components/contact';
import { FinalCta } from './components/final-cta';
import { Footer } from './components/footer';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    About,
    WhyChoose,
    Programs,
    Experience,
    Reviews,
    Membership,
    Gallery,
    Hours,
    Contact,
    FinalCta,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);

  readonly selectedGoal = signal<string | null>(null);
  readonly selectedNote = signal<string | null>(null);

  scrollToContact(goal?: string, note?: string): void {
    if (goal) {
      this.selectedGoal.set(goal);
    }
    if (note) {
      this.selectedNote.set(note);
    }

    if (isPlatformBrowser(this.platformId)) {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
