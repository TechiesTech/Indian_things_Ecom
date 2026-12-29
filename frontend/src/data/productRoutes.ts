import { PRODUCTS, Product } from './products';

const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const getProductSlug = (product: Product) =>
  `${slugify(product.name)}-${product.id}`;

export const getProductPath = (product: Product) =>
  `/products/${getProductSlug(product)}`;

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((product) => getProductSlug(product) === slug);
