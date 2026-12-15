import { Component, signal } from '@angular/core';
import { lawyer, visibleSections } from './data/lawyer';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class App {
  protected readonly lawyer = lawyer;
  protected readonly sections = visibleSections(lawyer.sections);
  protected readonly menuOpen = signal(false);
  protected readonly photoFailed = signal(false);
  protected readonly firstSection = this.sections.find(s => s.kind !== 'contact');
  protected readonly contactSection = this.sections.find(s => s.kind === 'contact');
  protected readonly whatsappHref = this.whatsappLink();
  protected readonly emailHref = !lawyer.demo && lawyer.contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lawyer.contact.email) ? 'mailto:' + lawyer.contact.email : null;

  protected toggleMenu(): void { this.menuOpen.update(value => !value); }
  protected closeMenu(): void { this.menuOpen.set(false); }
  protected illuminate(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !(event.currentTarget instanceof HTMLElement)) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
    card.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
  }
  private whatsappLink(): string | null {
    const number = lawyer.demo ? lawyer.portfolioWhatsapp : lawyer.contact.whatsapp;
    const digits = number?.replace(/\D/g, '') ?? '';
    if (!/^\d{10,15}$/.test(digits)) return null;
    return 'https://wa.me/' + digits + (lawyer.demo ? '?text=' + encodeURIComponent('Olá! Gostaria de saber mais sobre este modelo de site.') : '');
  }
}
