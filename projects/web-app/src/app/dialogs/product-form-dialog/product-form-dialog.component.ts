import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../models/product.model';

export interface ProductFormDialogData {
  mode: 'create' | 'edit';
  product?: Product;
}

@Component({
  selector: 'app-product-form-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './product-form-dialog.component.html',
})
export class ProductFormDialogComponent {
  readonly form: FormGroup;
  readonly isEdit: boolean;
  readonly categories: Product['category'][] = ['Mirrorless', 'DSLR', 'Compact', 'Cinema'];

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<ProductFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public readonly data: ProductFormDialogData
  ) {
    this.isEdit = data.mode === 'edit' && !!data.product;
    const p = data.product;

    this.form = this.fb.group({
      name: [p?.name ?? '', [Validators.required, Validators.minLength(2)]],
      brand: [p?.brand ?? '', [Validators.required]],
      category: [p?.category ?? 'Mirrorless', [Validators.required]],
      price: [p?.price ?? 999, [Validators.required, Validators.min(1)]],
      stock: [p?.stock ?? 10, [Validators.required, Validators.min(0)]],
      rating: [p?.rating ?? 4.5, [Validators.required, Validators.min(1), Validators.max(5)]],
      thumbnail: [p?.thumbnail ?? ''],
      description: [p?.description ?? '', [Validators.required, Validators.minLength(10)]],
      specsText: [p?.specs?.join(', ') ?? 'Full-Frame Sensor, 4K Video, Weather Sealed'],
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.value;
    const specs = String(raw.specsText ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const result: Omit<Product, 'id'> & { id?: number } = {
      ...(this.isEdit && this.data.product ? { id: this.data.product.id } : {}),
      name: raw.name,
      brand: raw.brand,
      category: raw.category,
      price: Number(raw.price),
      stock: Number(raw.stock),
      rating: Number(raw.rating),
      thumbnail: raw.thumbnail,
      description: raw.description,
      specs,
    };

    this.dialogRef.close(result);
  }
}
