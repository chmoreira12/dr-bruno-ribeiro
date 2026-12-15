import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { lawyer, visibleSections } from './data/lawyer';

describe('Bruno Ribeiro foundation', () => {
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
  it('keeps fictional profile contacts and OAB unset', () => {
    expect(lawyer.demo).toBe(true);
    expect(lawyer.portfolioWhatsapp).toBeNull();
    expect(Object.values(lawyer.contact).every(v => v === null)).toBe(true);
    expect(lawyer.identity.registration).toBe('');
  });
});
