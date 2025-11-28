export type BaseProduct = {
  id: number;
  name: string;
  price: number;
  category: string; // Додаємо category, щоб уникнути помилок
  description?: string;
};

export type Electronics = BaseProduct & {
  category: 'electronics';
  brand: string;
  model?: string;
};

export type Clothing = BaseProduct & {
  category: 'clothing';
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | string;
  color?: string;
};

export type Book = BaseProduct & {
  category: 'book';
  author: string;
  pages?: number;
};

export type CartItem<T extends BaseProduct> = {
  product: T;
  quantity: number;
};
