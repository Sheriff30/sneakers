import type { CartLine, Product } from '@app-types';
import { LANGUAGES, MOST_OF_ONE, PRODUCTS } from '@constants';

import { formatMoney } from './formatMoney';

export const productOf = (slug: string | undefined): Product | undefined => PRODUCTS.find((product) => product.slug === slug);

export const picture = (slug: string, view: number, isSmall = false) => `/shoes/${slug}-${view}${isSmall ? '-thumb' : ''}.jpg`;

export const percentOff = ({ price, was }: Pick<Product, 'price' | 'was'>) => Math.round((1 - price / was) * 100);

/** Only shoes that exist, in amounts that can be ordered, whatever was kept in the browser. */
export const cleaned = (kept: unknown): CartLine[] => {
  const lines = Array.isArray(kept) ? (kept as Partial<CartLine>[]) : [];
  return PRODUCTS.flatMap(({ slug }) => {
    const quantity = Math.min(Math.floor(Number(lines.find((line) => line?.slug === slug)?.quantity)), MOST_OF_ONE);
    return quantity > 0 ? [{ slug, quantity }] : [];
  });
};

export const added = (lines: CartLine[], slug: CartLine['slug'], quantity: number) => {
  const before = lines.find((line) => line.slug === slug)?.quantity ?? 0;
  return cleaned([{ slug, quantity: before + quantity }, ...lines.filter((line) => line.slug !== slug)]);
};

export const totalOf = (lines: CartLine[]) =>
  Math.round(lines.reduce((sum, { slug, quantity }) => sum + (productOf(slug)?.price ?? 0) * quantity, 0) * 100) / 100;

/** `$125.00`, the same way round inside an Arabic sentence. */
export const dollars = (amount: number, language: string) => {
  const text = formatMoney(amount, LANGUAGES.EN, { currency: 'USD' });
  return language === LANGUAGES.AR ? `\u2066${text}\u2069` : text;
};

/** "30 December 2026" */
export const longDay = (time: string, language: string) =>
  new Intl.DateTimeFormat(language === LANGUAGES.AR ? 'ar-EG-u-nu-latn' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(time));
