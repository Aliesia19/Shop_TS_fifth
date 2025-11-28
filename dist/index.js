"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const functions_1 = require("./functions");
/* --- ТЕСТОВІ ДАНІ --- */
const electronics = [
    { id: 1, name: 'Телефон X1', price: 10000, category: 'electronics', brand: 'TechCo', model: 'X1' },
    { id: 2, name: 'Навушники Y', price: 1500, category: 'electronics', brand: 'SoundInc' }
];
const clothing = [
    { id: 10, name: 'Футболка', price: 400, category: 'clothing', size: 'M', color: 'червоний' }
];
const books = [
    { id: 20, name: 'TypeScript Гайд', price: 800, category: 'book', author: 'Іван Автор' }
];
/* --- ТЕСТУВАННЯ ФУНКЦІЙ --- */
// Пошук товару
const phone = (0, functions_1.findProduct)(electronics, 1);
if (phone)
    console.log(`Знайдений товар: ${phone.name} (${phone.category}) - ${phone.price} грн`);
// Фільтрація за ціною
const cheapElectronics = (0, functions_1.filterByPrice)(electronics, 2000);
console.log('\nТовари до 2000 грн:');
console.table(cheapElectronics.map((p) => ({ Назва: p.name, Категорія: p.category, Ціна: p.price })));
// Робота з кошиком
let cart = [];
cart = (0, functions_1.addToCart)(cart, phone, 1);
cart = (0, functions_1.addToCart)(cart, (0, functions_1.findProduct)(clothing, 10), 2);
cart = (0, functions_1.addToCart)(cart, (0, functions_1.findProduct)(books, 20), 1);
// Лаконічний вивід кошика
console.log('\n--- Кошик ---');
cart.forEach((item) => {
    console.log(`${item.product.name} (${item.product.category}) - Ціна: ${item.product.price} грн x ${item.quantity} шт = ${item.product.price * item.quantity} грн`);
});
// Оновлення кількості
cart = (0, functions_1.updateQuantity)(cart, 10, 1);
console.log('\n--- Оновлений кошик ---');
cart.forEach((item) => {
    console.log(`${item.product.name} (${item.product.category}) - Ціна: ${item.product.price} грн x ${item.quantity} шт = ${item.product.price * item.quantity} грн`);
});
// Загальна сума
console.log(`\nЗагальна сума: ${(0, functions_1.calculateTotal)(cart)} грн`);
