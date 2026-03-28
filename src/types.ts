export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewType = 'dashboard' | 'inventory' | 'pos' | 'reports' | 'settings';
