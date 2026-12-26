import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductFormDialogComponent } from '../../dialogs/product-form-dialog/product-form-dialog.component';
import { DeleteConfirmDialogComponent } from '../../dialogs/delete-confirm-dialog/delete-confirm-dialog.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  private readonly pid = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('pid')))),
    { initialValue: 0 }
  );

  readonly product = computed(() => this.productService.getProductById(this.pid()));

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
        this.router.navigate(['/products']);
      }
    });
  }
}
