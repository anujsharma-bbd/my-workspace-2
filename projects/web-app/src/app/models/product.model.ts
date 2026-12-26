export interface Product {
  id: number;
  name: string;
  brand: string;
  category: 'Mirrorless' | 'DSLR' | 'Compact' | 'Cinema';
  price: number;
  stock: number;
  rating: number;
  thumbnail: string;
  description: string;
  specs: string[];
}
