"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateQuantity = exports.calculateTotal = exports.addToCart = exports.filterByPrice = exports.findProduct = void 0;
/**
 * Знайти товар за id
 */
const findProduct = (products, id) => {
    if (!Array.isArray(products))
        throw new TypeError('products повинен бути масивом');
    if (typeof id !== 'number')
        throw new TypeError('id повинен бути числом');
    return products.find((p) => p.id === id);
};
exports.findProduct = findProduct;
/**
 * Фільтрувати товари за ціною
 */
const filterByPrice = (products, maxPrice) => {
    if (!Array.isArray(products))
        throw new TypeError('products повинен бути масивом');
    if (typeof maxPrice !== 'number' || maxPrice < 0) {
        throw new TypeError('maxPrice повинен бути невідʼємним числом');
    }
    return products.filter((p) => p.price <= maxPrice);
};
exports.filterByPrice = filterByPrice;
/**
 * Додати товар у кошик
 */
const addToCart = (cart, product, quantity) => {
    if (!Array.isArray(cart))
        throw new TypeError('cart повинен бути масивом');
    if (!product)
        return cart;
    if (quantity <= 0)
        throw new TypeError('quantity повинен бути > 0');
    const newCart = [...cart];
    const index = newCart.findIndex((c) => c.product.id === product.id);
    if (index >= 0) {
        newCart[index].quantity += quantity;
    }
    else {
        newCart.push({ product, quantity });
    }
    return newCart;
};
exports.addToCart = addToCart;
/**
 * Підрахунок загальної вартості кошика
 */
const calculateTotal = (cart) => {
    if (!Array.isArray(cart))
        throw new TypeError('cart повинен бути масивом');
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};
exports.calculateTotal = calculateTotal;
/**
 * Оновлення кількості товару в кошику
 */
const updateQuantity = (cart, productId, quantity) => {
    if (!Array.isArray(cart))
        throw new TypeError('cart повинен бути масивом');
    if (quantity < 0)
        throw new TypeError('quantity не може бути відʼємним');
    return cart
        .map((c) => (c.product.id === productId ? { ...c, quantity } : c))
        .filter((c) => c.quantity > 0);
};
exports.updateQuantity = updateQuantity;
