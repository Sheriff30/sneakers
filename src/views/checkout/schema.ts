import { z } from 'zod';

import type { Address } from '@app-types';

export type CheckoutMessages = Record<'required' | 'badEmail' | 'tooLong', string>;

/** The same limits the database checks. */
export const checkoutSchema = (messages: CheckoutMessages) => {
  const text = (max: number) => z.string().trim().min(1, messages.required).max(max, messages.tooLong);

  return z.object({
    name: text(100),
    email: text(254).pipe(z.email(messages.badEmail)),
    address: text(200),
    city: text(100),
    zip: text(12),
    country: text(100),
  }) satisfies z.ZodType<Address>;
};
