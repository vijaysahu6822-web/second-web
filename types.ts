
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  size: string;
}

export enum CollectionType {
  ESSENTIALS = 'Street Essentials',
  CLASSICS = 'Urban Classics',
  DENIM = 'Midnight Denim',
  DROPS = 'Limited Drops'
}
