import { PRODUCTS } from './products';
const slugify = (value) => value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const getProductSlug = (product) => `${slugify(product.name)}-${product.id}`;
export const getProductPath = (product) => `/products/${getProductSlug(product)}`;
export const getProductBySlug = (slug) => PRODUCTS.find((product) => getProductSlug(product) === slug);
