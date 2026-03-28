import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Chrono Classic Watch',
    sku: 'CH-00219',
    category: 'Accessories',
    price: 129.00,
    stock: 12,
    image: 'https://picsum.photos/seed/watch/400/400',
    description: 'Premium leather wristwatch with minimalist design.'
  },
  {
    id: '2',
    name: 'Studio Pro Headphones',
    sku: 'HD-9901',
    category: 'Electronics',
    price: 249.50,
    stock: 8,
    image: 'https://picsum.photos/seed/headphones/400/400',
    description: 'Professional studio headphones with noise cancellation.'
  },
  {
    id: '3',
    name: 'Hydro Element Bottle',
    sku: 'BT-115',
    category: 'Office Supplies',
    price: 34.00,
    stock: 45,
    image: 'https://picsum.photos/seed/bottle/400/400',
    description: 'Minimalist white reusable water bottle.'
  },
  {
    id: '4',
    name: 'Smart Pulse Gen 2',
    sku: 'SW-4402',
    category: 'Electronics',
    price: 199.00,
    stock: 4,
    image: 'https://picsum.photos/seed/smartwatch/400/400',
    description: 'Latest generation smartwatch with health tracking.'
  },
  {
    id: '5',
    name: 'Tactile MK-80 Keyboard',
    sku: 'KB-8801',
    category: 'Electronics',
    price: 115.00,
    stock: 15,
    image: 'https://picsum.photos/seed/keyboard/400/400',
    description: 'Mechanical gaming keyboard with RGB lighting.'
  },
  {
    id: '6',
    name: 'Precision Flow Mouse',
    sku: 'MS-2203',
    category: 'Electronics',
    price: 89.00,
    stock: 21,
    image: 'https://picsum.photos/seed/mouse/400/400',
    description: 'Wireless ergonomic mouse for high precision.'
  },
  {
    id: '7',
    name: 'Aura Tab 11',
    sku: 'TB-1105',
    category: 'Electronics',
    price: 499.00,
    stock: 3,
    image: 'https://picsum.photos/seed/tablet/400/400',
    description: 'Sleek tablet device with high-resolution display.'
  },
  {
    id: '8',
    name: 'Neo-Instant Camera',
    sku: 'CM-7704',
    category: 'Electronics',
    price: 95.00,
    stock: 18,
    image: 'https://picsum.photos/seed/camera/400/400',
    description: 'Classic style instant camera for quick memories.'
  }
];

export const CATEGORIES = ['All Items', 'Electronics', 'Office Supplies', 'Apparel', 'Accessories', 'Food & Bev'];
