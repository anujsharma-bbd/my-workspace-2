import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

function createCameraThumbnail(bgColor: string, accentColor: string, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
    <rect width="320" height="220" rx="14" fill="${bgColor}"/>
    <rect x="75" y="65" width="170" height="105" rx="14" fill="#1e293b"/>
    <rect x="115" y="48" width="90" height="24" rx="6" fill="#334155"/>
    <circle cx="160" cy="118" r="38" fill="#0f172a" stroke="${accentColor}" stroke-width="5"/>
    <circle cx="160" cy="118" r="24" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
    <circle cx="152" cy="110" r="7" fill="#94a3b8" opacity="0.6"/>
    <circle cx="218" cy="84" r="6" fill="${accentColor}"/>
    <text x="160" y="198" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Sony Alpha a7 IV',
    brand: 'Sony',
    category: 'Mirrorless',
    price: 2498,
    stock: 14,
    rating: 4.9,
    thumbnail: createCameraThumbnail('#e0f2fe', '#0284c7', 'SONY α7 IV'),
    description:
      'Full-frame 33MP Exmor R CMOS sensor mirrorless camera with 4K 60p video, real-time Eye AF, and 5-axis in-body image stabilization.',
    specs: ['33MP Full-Frame Sensor', '4K 60p 10-bit Video', '759-Point Phase-Detection AF', '5-Axis IBIS'],
  },
  {
    id: 2,
    name: 'Canon EOS R5',
    brand: 'Canon',
    category: 'Mirrorless',
    price: 3399,
    stock: 8,
    rating: 4.8,
    thumbnail: createCameraThumbnail('#fee2e2', '#dc2626', 'CANON EOS R5'),
    description:
      'High-resolution 45MP full-frame mirrorless powerhouse capable of 8K RAW internal video recording and up to 20 fps silent electronic shutter.',
    specs: ['45MP Full-Frame CMOS', '8K 30p RAW Video', 'Dual Pixel CMOS AF II', 'Up to 8-Stop IBIS'],
  },
  {
    id: 3,
    name: 'Fujifilm X-T5',
    brand: 'Fujifilm',
    category: 'Mirrorless',
    price: 1699,
    stock: 21,
    rating: 4.8,
    thumbnail: createCameraThumbnail('#dcfce7', '#16a34a', 'FUJIFILM X-T5'),
    description:
      'Classic dial-based APS-C mirrorless camera featuring a 40.2MP X-Trans CMOS 5 HR sensor, 6.2K/30p video, and iconic film simulations.',
    specs: ['40.2MP APS-C X-Trans', '6.2K 30p Video', '19 Film Simulations', '7-Stop IBIS'],
  },
  {
    id: 4,
    name: 'Nikon Z8',
    brand: 'Nikon',
    category: 'Mirrorless',
    price: 3996,
    stock: 5,
    rating: 4.9,
    thumbnail: createCameraThumbnail('#fef9c3', '#ca8a04', 'NIKON Z8'),
    description:
      'Flagship-grade 45.7MP stacked CMOS sensor in a compact body with 8.3K/60p N-RAW video and blackout-free 120 fps burst shooting.',
    specs: ['45.7MP Stacked CMOS', '8.3K 60p N-RAW', 'Deep Learning AF', 'Dual USB-C Ports'],
  },
  {
    id: 5,
    name: 'Leica Q3',
    brand: 'Leica',
    category: 'Compact',
    price: 5995,
    stock: 3,
    rating: 4.7,
    thumbnail: createCameraThumbnail('#f3e8ff', '#9333ea', 'LEICA Q3'),
    description:
      'Premium full-frame compact camera with a fixed Summilux 28mm f/1.7 ASPH lens, triple-resolution 60MP sensor, and tilting OLED display.',
    specs: ['60MP / 36MP / 18MP', 'Summilux 28mm f/1.7', '8K Video Recording', 'IP52 Weather Sealed'],
  },
  {
    id: 6,
    name: 'Canon EOS 5D Mark IV',
    brand: 'Canon',
    category: 'DSLR',
    price: 2299,
    stock: 10,
    rating: 4.7,
    thumbnail: createCameraThumbnail('#ffedd5', '#ea580c', 'CANON 5D IV'),
    description:
      'Workhorse 30.4MP full-frame DSLR trusted by studio and event photographers for its rugged build, optical viewfinder, and Dual Pixel AF.',
    specs: ['30.4MP Full-Frame CMOS', '61-Point AF System', '4K 30p Motion JPEG', 'Built-in GPS & Wi-Fi'],
  },
];

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly productsSignal = signal<Product[]>(INITIAL_PRODUCTS);
  readonly products = this.productsSignal.asReadonly();

  getProductById(id: number): Product | undefined {
    return this.productsSignal().find((p) => p.id === id);
  }

  addProduct(productData: Omit<Product, 'id'>): Product {
    const current = this.productsSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((p) => p.id)) + 1 : 1;
    const newProduct: Product = {
      ...productData,
      id: nextId,
      thumbnail:
        productData.thumbnail?.trim() ||
        createCameraThumbnail('#e2e8f0', '#2563eb', productData.name.toUpperCase().slice(0, 14)),
    };
    this.productsSignal.update((list) => [newProduct, ...list]);
    return newProduct;
  }

  updateProduct(updated: Product): void {
    this.productsSignal.update((list) =>
      list.map((p) => (p.id === updated.id ? { ...updated } : p))
    );
  }

  deleteProduct(id: number): void {
    this.productsSignal.update((list) => list.filter((p) => p.id !== id));
  }
}
