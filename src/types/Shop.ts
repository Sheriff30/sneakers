import type { PRODUCTS } from '@constants';

export type Product = (typeof PRODUCTS)[number];
export type ProductSlug = Product['slug'];

export type CartLine = { slug: ProductSlug; quantity: number };

export type Address = { name: string; email: string; address: string; city: string; zip: string; country: string };

export type OrderForCreateDto = Address & { id: string; items: CartLine[] };

export type OrderForReadDto = { id: string; number: number; total: number; createdAt: string; items: (CartLine & { price: number })[] };
