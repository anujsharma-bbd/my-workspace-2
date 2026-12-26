import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ProductService } from './services/product.service';
import { ThemeService } from './services/theme.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render left sidebar, right sidebar, and footer content', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const leftSidebar = compiled.querySelector('.app-sidebar-left');
    const rightSidebar = compiled.querySelector('.app-sidebar-right');
    const footer = compiled.querySelector('.ecommerce-footer');

    expect(leftSidebar?.textContent).toContain('Browse & Filter');
    expect(leftSidebar?.textContent).toContain('CameraStore Promise');
    expect(rightSidebar?.textContent).toContain('Catalog Snapshot');
    expect(rightSidebar?.textContent).toContain('Top Rated Cameras');
    expect(rightSidebar?.textContent).toContain('Quick Buying Guide');
    expect(footer?.textContent).toContain('Customer Care');
    expect(footer?.textContent).toContain('Contact & Showroom');
    expect(footer?.textContent).toContain('CameraStore. All rights reserved.');
  });

  it('should filter products by category, brand, price range, and reset cleanly', () => {
    const service = TestBed.inject(ProductService);

    expect(service.filteredProducts().length).toBe(6);

    service.setCategory('DSLR');
    expect(service.filteredProducts().every((p) => p.category === 'DSLR')).toBe(true);
    expect(service.filteredProducts().length).toBe(1);

    service.resetFilters();
    service.setBrand('Canon');
    expect(service.filteredProducts().every((p) => p.brand === 'Canon')).toBe(true);
    expect(service.filteredProducts().length).toBe(2);

    service.setPriceRange('under-2500');
    expect(service.filteredProducts().every((p) => p.price < 2500)).toBe(true);
    expect(service.filteredProducts().length).toBe(1);

    service.resetFilters();
    expect(service.hasActiveFilters()).toBe(false);
    expect(service.filteredProducts().length).toBe(6);
  });

  it('should toggle theme from header button and update document attributes on theme option change', async () => {
    const fixture = TestBed.createComponent(App);
    const themeService = TestBed.inject(ThemeService);
    themeService.setTheme('light');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const toggleBtn = compiled.querySelector('.theme-toggle-btn') as HTMLButtonElement | null;
    expect(toggleBtn).toBeTruthy();

    toggleBtn?.click();
    fixture.detectChanges();
    expect(themeService.activeThemeId()).toBe('dark');
    expect(document.documentElement.getAttribute('data-app-theme')).toBe('dark');
    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('dark');

    themeService.setTheme('emerald');
    fixture.detectChanges();
    expect(themeService.activeThemeId()).toBe('emerald');
    expect(document.documentElement.getAttribute('data-app-theme')).toBe('emerald');
    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('light');

    themeService.setTheme('sunset');
    fixture.detectChanges();
    expect(themeService.isDark()).toBe(true);
    expect(document.documentElement.getAttribute('data-app-theme')).toBe('sunset');
    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('dark');

    // Toggling from dark returns to last selected light theme (emerald)
    toggleBtn?.click();
    fixture.detectChanges();
    expect(themeService.activeThemeId()).toBe('emerald');

    themeService.setTheme('light');
  });
});
