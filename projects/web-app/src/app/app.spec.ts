import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ProductService } from './services/product.service';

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

  it('should render left and right sidebar content', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const leftSidebar = compiled.querySelector('.app-sidebar-left');
    const rightSidebar = compiled.querySelector('.app-sidebar-right');

    expect(leftSidebar?.textContent).toContain('Browse & Filter');
    expect(leftSidebar?.textContent).toContain('CameraStore Promise');
    expect(rightSidebar?.textContent).toContain('Catalog Snapshot');
    expect(rightSidebar?.textContent).toContain('Top Rated Cameras');
    expect(rightSidebar?.textContent).toContain('Quick Buying Guide');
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
});
