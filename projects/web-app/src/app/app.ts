import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CategoryFilter, PriceRangeFilter, ProductService } from './services/product.service';
import { ThemeId, ThemeService } from './services/theme.service';

@Component({
  imports: [
    CurrencyPipe,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  protected readonly productService = inject(ProductService);
  protected readonly themeService = inject(ThemeService);

  protected readonly title = signal('CameraStore');
  protected readonly currentYear = new Date().getFullYear();
  protected readonly loggedInUser = signal({
    name: 'Anuj Sharma',
    email: 'anuj.sharma@camerastore.dev',
    initials: 'AS',
  });

  protected readonly priceOptions: readonly { label: string; value: PriceRangeFilter }[] = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under $2,500', value: 'under-2500' },
    { label: '$2,500 – $4,000', value: '2500-4000' },
    { label: 'Over $4,000', value: 'over-4000' },
  ];

  protected readonly storePerks = [
    { icon: 'local_shipping', title: 'Free Insured Shipping', detail: 'Express delivery over $500' },
    { icon: 'verified_user', title: '2-Year Pro Warranty', detail: 'Authorized dealer coverage' },
    { icon: 'autorenew', title: '30-Day Field Trial', detail: 'Hassle-free gear returns' },
    { icon: 'swap_horiz', title: 'Camera Trade-In', detail: 'Instant quote on used bodies' },
  ];

  protected readonly buyingTips = [
    {
      title: 'Full-Frame vs APS-C',
      text: 'Choose full-frame for low-light depth, or APS-C for compact travel kits.',
    },
    {
      title: 'In-Body Stabilization',
      text: '5-to-8 stop IBIS keeps handheld 4K/8K footage and slow shutters crisp.',
    },
    {
      title: 'Autofocus Tracking',
      text: 'Subject-recognition Eye AF excels for portraits, sports, and wildlife.',
    },
  ];

  protected selectCategory(category: CategoryFilter): void {
    this.productService.setCategory(category);
    this.navigateToCatalog();
  }

  protected selectBrand(brand: string): void {
    this.productService.setBrand(brand);
    this.navigateToCatalog();
  }

  protected selectPriceRange(range: PriceRangeFilter): void {
    this.productService.setPriceRange(range);
    this.navigateToCatalog();
  }

  protected toggleInStock(): void {
    this.productService.toggleInStockOnly();
    this.navigateToCatalog();
  }

  protected resetAllFilters(): void {
    this.productService.resetFilters();
    this.navigateToCatalog();
  }

  protected selectTheme(themeId: ThemeId): void {
    this.themeService.setTheme(themeId);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  private navigateToCatalog(): void {
    if (!this.router.url.startsWith('/products')) {
      this.router.navigate(['/products']);
    }
  }
}
