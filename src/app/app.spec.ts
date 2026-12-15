import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders the real brand and menu content', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Le bon');
    expect(compiled.querySelectorAll('.menu-item').length).toBe(2);
    expect(compiled.textContent).toContain('Burger bœuf');
    expect(compiled.textContent).toContain('12 000 Ar');
    expect(compiled.querySelector('.brand-logo')?.getAttribute('src')).toBe('/images/logo.webp');
    expect(compiled.textContent).not.toContain('provisoire');
  });

  it('filters menu items by category', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]') as NodeListOf<HTMLButtonElement>;
    const sandwichTab = Array.from(tabs).find((tab) => tab.textContent?.trim() === 'Tacos & sandwichs');

    expect(sandwichTab).toBeTruthy();
    sandwichTab!.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.menu-item').length).toBe(2);
    expect(fixture.nativeElement.querySelector('.menu-item h3')?.textContent).toBe('Tacos jambon-poulet');
  });

  it('uses the supplied product photos and omits the discontinued beef hot dog', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const tabs = Array.from(compiled.querySelectorAll('[role="tab"]')) as HTMLButtonElement[];
    const productNames = () =>
      Array.from(compiled.querySelectorAll('.menu-item h3')).map((heading) => heading.textContent?.trim());
    const productImageSources = () =>
      Array.from(compiled.querySelectorAll('.menu-item img')).map((image) => image.getAttribute('src'));
    const selectCategory = (category: string) => {
      const tab = tabs.find((candidate) => candidate.textContent?.trim() === category);
      expect(tab).toBeTruthy();
      tab!.click();
      fixture.detectChanges();
    };

    selectCategory('Hot-dogs');
    expect(productNames()).toEqual(['Hot-dog poulet', 'Hot-dog porc']);

    selectCategory('Assiettes & accompagnements');
    expect(productImageSources()).toContain('/images/Frites.webp');

    selectCategory('Boissons');
    expect(productImageSources()).toEqual([
      '/images/Slushy.webp',
      '/images/JellyFruity.webp',
      '/images/JellyChoco.webp',
      '/images/Pina.webp',
      '/images/Limonade.webp',
      '/images/Blend.webp'
    ]);
  });

  it('uses the supplied phone and location in working contact links', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('a[href="tel:+261361200141"]')?.textContent).toContain('Commander');
    expect(compiled.querySelectorAll('a[href*="wa.me"]').length).toBe(0);
    expect(compiled.querySelectorAll('.visit-social-link').length).toBe(3);
    expect(compiled.querySelector('#contact')?.textContent).toContain(
      'Ouvert du lundi au samedi, de 11 h à 19 h.'
    );
    expect(
      compiled.querySelector('.detail-link[href="https://maps.app.goo.gl/JcwJArzpeM2Y1xN7A"]')?.textContent
    ).toContain('4GJR+XWM, Androhibe');
  });

  it('opens the image lightbox from a gallery tile', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.gallery-tile') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeTruthy();
  });
});
