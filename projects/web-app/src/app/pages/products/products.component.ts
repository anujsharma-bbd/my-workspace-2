import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductFormDialogComponent } from '../../dialogs/product-form-dialog/product-form-dialog.component';
import { DeleteConfirmDialogComponent } from '../../dialogs/delete-confirm-dialog/delete-confirm-dialog.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CurrencyPipe,
    RouterLink,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly searchTerm = signal('');
  readonly products = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const all = this.productService.products();
    if (!term) return all;
    return all.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  });

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  openCreateDialog(): void {
    const ref = this.dialog.open(ProductFormDialogComponent, {
      width: '680px',
      data: { mode: 'create' },
    });

    ref.afterClosed().subscribe((result) => {
      if (result) {
        this.productService.addProduct(result);
        this.snackBar.open(`Added "${result.name}"`, 'Close', { duration: 2500 });
      }
    });
  }

  openEditDialog(product: Product): void {
    const ref = this.dialog.open(ProductFormDialogComponent, {
      width: '680px',
      data: { mode: 'edit', product },
    });

    ref.afterClosed().subscribe((result) => {
      if (result) {
        this.productService.updateProduct(result);
        this.snackBar.open(`Updated "${result.name}"`, 'Close', { duration: 2500 });
      }
    });
  }

  openDeleteDialog(product: Product): void {
    const ref = this.dialog.open(DeleteConfirmDialogComponent, {
      width: '420px',
      data: { productName: product.name },
    });

    ref.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.productService.deleteProduct(product.id);
        this.snackBar.open(`Deleted "${product.name}"`, 'Close', { duration: 2500 });
      }
    });
  }
}
