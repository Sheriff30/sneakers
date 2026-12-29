/** What is sold. `was` is the price before the offer. The database keeps the same prices and charges its own. */
export const PRODUCTS = [
  { slug: 'fall', price: 125, was: 250, lists: ['men', 'women'] },
  { slug: 'lagoon', price: 140, was: 200, lists: ['men', 'women'] },
  { slug: 'forest', price: 98, was: 140, lists: ['men'] },
  { slug: 'midnight', price: 150, was: 200, lists: ['men'] },
  { slug: 'berry', price: 112.5, was: 150, lists: ['women'] },
  { slug: 'plum', price: 135, was: 180, lists: ['women'] },
] as const;

/** Every shoe has four pictures: `/shoes/<slug>-<number>.jpg`, and a small one ending in `-thumb`. */
export const VIEWS = [1, 2, 3, 4] as const;

export const MOST_OF_ONE = 10;

export const CART_STORAGE_KEY = 'sneakers-cart';
/** Orders made here without an account, for the account made afterwards. */
export const GUEST_STORAGE_KEY = 'sneakers-guest';
