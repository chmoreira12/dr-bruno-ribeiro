import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { lawyer, visibleSections } from './data/lawyer';

describe('Bruno Ribeiro portfolio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });
  it('renders Bruno and a single main heading', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('h1').length).toBe(1);
    expect(root.querySelector('h1')?.textContent).toContain(lawyer.identity.name);
  });
  it('renders enabled modules in configured order with matching navigation', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(Array.from(root.querySelectorAll('.module'), node => node.id)).toEqual(visibleSections(lawyer.sections).map(s => s.id));
    for (const link of root.querySelectorAll('nav a')) expect(root.querySelector(link.getAttribute('href')!)).not.toBeNull();
  });
  it('filters disabled and empty card sections and duplicate IDs', () => {
    const first = lawyer.sections[0];
    const result = visibleSections([first, first, {...first,id:'empty',items:[]},{...first,id:'hidden',enabled:false}]);
    expect(result.map(s => s.id)).toEqual([first.id]);
  });
  it('supports a new section and optional items', () => {
    const first = lawyer.sections[0];
    const result = visibleSections([{...first,id:'publicacoes',items:[{...first.items[0],enabled:false},...first.items.slice(1)]}]);
    expect(result[0].items.length).toBe(first.items.length - 1);
  });
  it('renders the career section immediately after about using the same card structure as practice', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('#sobre')?.nextElementSibling?.id).toBe('trajetoria');
    const practiceCards = root.querySelectorAll('#atuacao .cards > .card');
    const careerCards = root.querySelectorAll('#trajetoria .cards > .card');
    expect(practiceCards.length).toBe(4);
    expect(careerCards.length).toBe(practiceCards.length);
    expect(root.querySelectorAll('#trajetoria .card details summary').length).toBe(4);
    expect(root.querySelector('nav a[href="#trajetoria"]')?.textContent?.trim()).toBe('Trajetória');
  });
  it('supports a mobile menu with Escape and section selection', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('.menu-toggle')!;
    button.click(); fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    root.querySelector<HTMLAnchorElement>('#main-navigation a[href="#sobre"]')!.click(); fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click(); fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
  it('has valid internal links and only the configured portfolio WhatsApp', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    for (const link of root.querySelectorAll('a[href^="#"]')) {
      expect(root.querySelector(link.getAttribute('href')!)).not.toBeNull();
    }
    const external = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href]')).filter(link => !link.getAttribute('href')!.startsWith('#'));
    expect(external.length).toBe(1);
    expect(external[0].closest('#contato')).not.toBeNull();
    expect(external[0].textContent?.trim()).toBe('Fale comigo');
    const url = new URL(external[0].href);
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/' + lawyer.portfolioWhatsapp!.replace(/\D/g, ''));
    expect(url.searchParams.get('text')).toContain('modelo de site');
    expect(root.querySelector('#contato')?.textContent).not.toContain(lawyer.portfolioWhatsapp!);
    expect(root.querySelector('.contact-status')).toBeNull();
    expect(root.querySelector('.specialization')?.textContent?.trim()).toBe(lawyer.hero.specialization);
    expect(root.querySelector('.footer-bottom')?.textContent?.trim()).toBe('Portfólio profissional — ' + lawyer.identity.name);
    expect(root.querySelector('.hero-photo img')?.getAttribute('src')).toBe(lawyer.images.hero);
  });
  it('renders the approved portrait and restores the monogram if loading fails', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const img = root.querySelector<HTMLImageElement>('.hero-photo img')!;
    expect(img.getAttribute('src')).toBe(lawyer.images.hero);
    expect(img.getAttribute('width')).toBe(String(lawyer.images.heroWidth));
    expect(img.getAttribute('height')).toBe(String(lawyer.images.heroHeight));
    expect(root.querySelector('.hero.with-photo')).not.toBeNull();
    expect(root.querySelector('.hero-art')).toBeNull();
    img.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(root.querySelector('.hero-photo')).toBeNull();
    expect(root.querySelector('.hero-art')).not.toBeNull();
    expect(root.querySelector('.hero.with-photo')).toBeNull();
    expect(root.querySelector('h1')?.textContent).toContain(lawyer.identity.name);
  });
  it('keeps the fictional professional contacts and OAB unset', () => {
    expect(lawyer.demo).toBe(true);
    expect(lawyer.portfolioWhatsapp).toBeTruthy();
    expect(Object.values(lawyer.contact).every(v => v === null)).toBe(true);
    expect(lawyer.identity.registration).toBe('');
  });
});
