import { BaseProduct, CartItem } from './types';

//Знайти товар за id
export const findProduct = <T extends BaseProduct>(
  products: T[],
  id: number
): T | undefined => {
  if (!Array.isArray(products)) throw new TypeError('products повинен бути масивом');
  if (typeof id !== 'number') throw new TypeError('id повинен бути числом');
  return products.find((p) => p.id === id);
};

//Фільтрувати товари за ціною
export const filterByPrice = <T extends BaseProduct>(
  products: T[],
  maxPrice: number
): T[] => {
  if (!Array.isArray(products)) throw new TypeError('products повинен бути масивом');
  if (typeof maxPrice !== 'number' || maxPrice < 0) {
    throw new TypeError('maxPrice повинен бути невідʼємним числом');
  }
  return products.filter((p) => p.price <= maxPrice);
};

//Додати товар у кошик
export const addToCart = <T extends BaseProduct>(
  cart: CartItem<T>[],
  product: T | undefined,
  quantity: number
): CartItem<T>[] => {
  if (!Array.isArray(cart)) throw new TypeError('cart повинен бути масивом');
  if (!product) return cart;
  if (quantity <= 0) throw new TypeError('quantity повинен бути > 0');

  const newCart = [...cart];
  const index = newCart.findIndex((c) => c.product.id === product.id);

  if (index >= 0) {
    newCart[index].quantity += quantity;
  } else {
    newCart.push({ product, quantity });
  }

  return newCart;
};

//Підрахунок загальної вартості кошика
export const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
  if (!Array.isArray(cart)) throw new TypeError('cart повинен бути масивом');
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};

//Оновлення кількості товару в кошику
export const updateQuantity = <T extends BaseProduct>(
  cart: CartItem<T>[],
  productId: number,
  quantity: number
): CartItem<T>[] => {
  if (!Array.isArray(cart)) throw new TypeError('cart повинен бути масивом');
  if (quantity < 0) throw new TypeError('quantity не може бути відʼємним');

  return cart
    .map((c) => (c.product.id === productId ? { ...c, quantity } : c))
    .filter((c) => c.quantity > 0);
};
