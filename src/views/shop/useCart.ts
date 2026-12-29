import { useSyncExternalStore } from 'react';

import type { CartLine, ProductSlug } from '@app-types';

import { CART_STORAGE_KEY } from '@constants';
import { added, cleaned, getPersistentData, persistData } from '@utils';

let lines: CartLine[] | undefined;
const listeners = new Set<() => void>();

const read = () => (lines ??= cleaned(getPersistentData<unknown>(CART_STORAGE_KEY)));
const tell = () => listeners.forEach((listener) => listener());

const write = (next: CartLine[]) => {
  lines = next;
  try {
    persistData(CART_STORAGE_KEY, next);
  } catch {
    // Storage blocked: the cart lasts for this visit.
  }
  tell();
};

const subscribe = (listener: () => void) => {
  /** Another tab changed the cart. */
  const handleStorage = ({ key }: StorageEvent) => {
    if (key !== CART_STORAGE_KEY) return;
    lines = undefined;
    tell();
  };
  listeners.add(listener);
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
};

const NONE: CartLine[] = [];
const add = (slug: ProductSlug, quantity: number) => write(added(read(), slug, quantity));
const remove = (slug: ProductSlug) => write(read().filter((line) => line.slug !== slug));
const clear = () => write([]);

/** The cart, kept in the browser and the same in every tab. */
export const useCart = () => {
  const current = useSyncExternalStore(subscribe, read, () => NONE);
  return { lines: current, count: current.reduce((sum, { quantity }) => sum + quantity, 0), add, remove, clear };
};
