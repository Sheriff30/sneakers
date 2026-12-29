import type { FC } from 'react';

import type { Product } from '@app-types';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { dollars, percentOff, picture } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';

import { Reveal } from './Reveal';

/** Where a shoe is shown: the first one is the home page. */
export const shoePath = (slug: string) => (slug === 'fall' ? FULL_ROUTES_PATH.HOME.INDEX : `${FULL_ROUTES_PATH.SITE.SHOES}/${slug}`);

/** A shoe in a list. Under the pointer it is seen from its side. */
export const ShoeCard: FC<{ product: Product; step: number }> = ({ product, step }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { slug, price, was } = product;

  return (
    <Reveal step={step}>
      <KitLink href={shoePath(slug)} className="group focus-ring rounded-picture block">
        <span className="rounded-picture relative block aspect-square overflow-hidden">
          <img
            src={picture(slug, 1)}
            alt=""
            loading="lazy"
            width="1000"
            height="1000"
            className="size-full object-cover transition-transform group-hover:scale-105"
          />
          <img
            src={picture(slug, 4)}
            alt=""
            loading="lazy"
            width="1000"
            height="1000"
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <span className="type-strong bg-ink absolute start-4 top-4 rounded-md px-2.5 text-white">{percentOff(product)}%</span>
        </span>
        <span className="type-menu text-ink group-hover:text-slate mt-5 block transition-colors">{t(`shoe.${slug}.name`)}</span>
        <span className="mt-1 flex items-baseline gap-3">
          <span className="type-strong text-ink">{dollars(price, language)}</span>
          <s className="type-body text-slate">
            <span className="sr-only">{t('product.old')} </span>
            {dollars(was, language)}
          </s>
        </span>
      </KitLink>
    </Reveal>
  );
};
