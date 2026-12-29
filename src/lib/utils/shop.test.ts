import { describe, expect, it } from 'vite-plus/test';

import { added, cleaned, percentOff, productOf, totalOf } from './shop';

describe('cleaned', () => {
  it('keeps shoes that exist, in amounts that can be ordered', () => {
    const kept = [
      { slug: 'fall', quantity: 99 },
      { slug: 'boots', quantity: 1 },
      { slug: 'plum', quantity: -2 },
      { slug: 'berry', quantity: '2' },
    ];
    expect(cleaned(kept)).toEqual([
      { slug: 'fall', quantity: 10 },
      { slug: 'berry', quantity: 2 },
    ]);
    expect(cleaned('broken')).toEqual([]);
    expect(cleaned([null])).toEqual([]);
  });
});

describe('added', () => {
  it('adds to the pairs already there', () => {
    expect(added([{ slug: 'fall', quantity: 1 }], 'fall', 2)).toEqual([{ slug: 'fall', quantity: 3 }]);
  });
});

describe('totalOf', () => {
  it('adds up to the cent', () => {
    expect(
      totalOf([
        { slug: 'fall', quantity: 3 },
        { slug: 'berry', quantity: 1 },
      ]),
    ).toBe(487.5);
  });
});

describe('percentOff', () => {
  it('is half for the shoe of the fall', () => {
    const fall = productOf('fall');
    expect(fall && percentOff(fall)).toBe(50);
  });
});
