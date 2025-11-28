import { Electronics, Clothing, Book, BaseProduct, CartItem } from './types';
import { findProduct, filterByPrice, addToCart, calculateTotal, updateQuantity } from './functions';

const electronics: Electronics[] = [
  { id: 1, name: 'Телефон X1', price: 10000, category: 'electronics', brand: 'TechCo', model: 'X1' },
  { id: 2, name: 'Навушники Y', price: 1500, category: 'electronics', brand: 'SoundInc' }
];

const clothing: Clothing[] = [
  { id: 10, name: 'Футболка', price: 400, category: 'clothing', size: 'M', color: 'червоний' }
];

const books: Book[] = [
  { id: 20, name: 'TypeScript Гайд', price: 800, category: 'book', author: 'Іван Автор' }
];

// Пошук товару
const phone = findProduct(electronics, 1);
if (phone) console.log(`Знайдений товар: ${phone.name} (${phone.category}) - ${phone.price} грн`);

// Фільтрація за ціною
const cheapElectronics = filterByPrice(electronics, 2000);
console.log('\nТовари до 2000 грн:');
console.table(
  cheapElectronics.map((p) => ({ Назва: p.name, Категорія: p.category, Ціна: p.price }))
);

// Робота з кошиком
let cart: CartItem<Electronics | Clothing | Book>[] = [];
cart = addToCart(cart, phone, 1);
cart = addToCart(cart, findProduct(clothing, 10), 2);
cart = addToCart(cart, findProduct(books, 20), 1);

// Лаконічний вивід кошика
console.log('\n--- Кошик ---');
cart.forEach((item) => {
  console.log(`${item.product.name} (${item.product.category}) - Ціна: ${item.product.price} грн x ${item.quantity} шт = ${item.product.price * item.quantity} грн`);
});

// Оновлення кількості
cart = updateQuantity(cart, 10, 1);
console.log('\n--- Оновлений кошик ---');
cart.forEach((item) => {
  console.log(`${item.product.name} (${item.product.category}) - Ціна: ${item.product.price} грн x ${item.quantity} шт = ${item.product.price * item.quantity} грн`);
});

// Загальна сума
console.log(`\nЗагальна сума: ${calculateTotal(cart)} грн`);
