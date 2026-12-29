import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { PRODUCTS } from '@constants';
import { ShoeCard } from '@views/shop';

type CollectionPageProps = { list: 'collections' | 'men' | 'women' };

/** Every shoe, or only the men's or the women's. */
const CollectionPage: FC<CollectionPageProps> = ({ list }) => {
  const { t } = useAppTranslation('site');
  const products = PRODUCTS.filter(({ lists }) => list === 'collections' || lists.some((name) => name === list));

  return (
    <div className="column tablet:pt-20 pt-12">
      <h1 className="type-title text-ink rise-in">{t(`list.${list}.title`)}</h1>
      <p className="type-body text-slate rise-in mt-4 max-w-120 [--step:1]">{t(`list.${list}.text`)}</p>
      <ul key={list} className="desktop:grid-cols-3 tablet:grid-cols-2 desktop:gap-x-8 tablet:mt-14 mt-10 grid gap-x-6 gap-y-14">
        {products.map((product, index) => (
          <li key={product.slug}>
            <ShoeCard product={product} step={index % 3} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CollectionPage;
