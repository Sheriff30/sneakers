import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { dollars, picture } from '@utils';

type OrderLinesProps = { lines: { slug: string; quantity: number; price: number }[] };

/** What is in an order, with the picture, how many and what they cost. */
export const OrderLines: FC<OrderLinesProps> = ({ lines }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');

  return (
    <ul className="flex flex-col gap-5">
      {lines.map(({ slug, quantity, price }) => (
        <li key={slug} className="flex items-center gap-4">
          <img src={picture(slug, 1, true)} alt="" width="64" height="64" className="rounded-box size-16" />
          <p className="type-body text-slate min-w-0 grow">
            <span className="type-strong text-ink block">{t(`shoe.${slug}.name`)}</span>
            {dollars(price, language)} x {quantity}
          </p>
          <span className="type-strong text-ink">{dollars(price * quantity, language)}</span>
        </li>
      ))}
    </ul>
  );
};
