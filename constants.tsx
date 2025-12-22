
import { Product, CollectionType } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'VERSE OVERSIZE HOODIE',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.ESSENTIALS,
    description: 'Ultra-soft cotton blend with a dropped shoulder silhouette.'
  },
  {
    id: '2',
    name: 'MIDNIGHT RAW DENIM',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.DENIM,
    description: 'Hand-dyed indigo raw denim with heavy stitch detailing.'
  },
  {
    id: '3',
    name: 'NEON GHOST TEE',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.CLASSICS,
    description: 'Breathable tech-fabric with glow-in-the-dark graphic.'
  },
  {
    id: '4',
    name: 'URBAN TACTICAL VEST',
    price: 110.00,
    image: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.DROPS,
    description: 'Multi-pocket utility vest for the modern nomad.'
  },
  {
    id: '5',
    name: 'STREET RELIC BEANIE',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1576871333020-2219bc040683?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.ESSENTIALS,
    description: 'Heavy knit acrylic for year-round comfort.'
  },
  {
    id: '6',
    name: 'CARBON CARGO PANTS',
    price: 125.00,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop',
    category: CollectionType.CLASSICS,
    description: 'Reinforced knees and tech-wear inspired pockets.'
  }
];
