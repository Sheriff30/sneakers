import { type FC, useRef, useState } from 'react';
import { useParams } from 'react-router';

import type { Product } from '@app-types';

import { KitLink } from '@contexts';
import { useAppTranslation, useToast } from '@hooks/shared';

import { CartIcon } from '@assets/icons';
import { MOST_OF_ONE, PRODUCTS } from '@constants';
import { dollars, percentOff, picture, productOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { Gallery, Quantity } from '@views/product';
import { flyToCart, shoePath, shopButton, useCart } from '@views/shop';

const Shoe: FC<{ product: Product }> = ({ product }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { toast } = useToast();
  const { lines, add } = useCart();
  const [quantity, setQuantity] = useState(0);
  /** Said to a screen reader. Everyone else sees the shoe fly and the count go up. */
  const [note, setNote] = useState('');
  const pictureRef = useRef<HTMLImageElement>(null);

  const { slug, price, was } = product;
  const name = t(`shoe.${slug}.name`);
  const held = lines.find((line) => line.slug === slug)?.quantity ?? 0;

  /** Pressing without choosing how many means one. */
  const handleAdd = () => {
    const wanted = Math.max(quantity, 1);
    if (held + wanted > MOST_OF_ONE) {
      toast({ title: t('cart.full'), tone: 'warning' });
      return;
    }
    flyToCart(pictureRef.current);
    add(slug, wanted);
    setQuantity(0);
    setNote(t('cart.added', { count: wanted }));
  };

  return (
    <div className="column tablet:pt-12 desktop:pt-24 desktop:px-11.25 max-tablet:pt-0">
      <div className="desktop:grid-cols-product desktop:justify-between tablet:gap-12 desktop:items-start grid gap-6">
        <Gallery slug={slug} name={name} pictureRef={pictureRef} />

        <section className="desktop:pt-16.75">
          <p role="status" className="sr-only">
            {note}
          </p>
          <p className="type-label text-slate rise-in">{t('product.company')}</p>
          <h1 className="type-title text-ink tablet:mt-6 rise-in mt-4 [--step:1]">{name}</h1>
          <p className="type-body text-slate desktop:mt-8 tablet:mt-6 rise-in mt-4 [--step:2]">{t(`shoe.${slug}.text`)}</p>

          <div className="desktop:mt-8 tablet:mt-6 tablet:flex-wrap rise-in mt-8 flex items-center gap-x-4 gap-y-2 [--step:3]">
            <p className="type-price text-ink">{dollars(price, language)}</p>
            <p className="type-strong bg-ink rounded-md px-2.5 text-white">
              <span aria-hidden>{percentOff(product)}%</span>
              <span className="sr-only">{t('product.off', { percent: percentOff(product) })}</span>
            </p>
            <p className="type-strong text-slate max-tablet:ms-auto tablet:w-full">
              <span className="sr-only">{t('product.old')} </span>
              <s>{dollars(was, language)}</s>
            </p>
          </div>

          <div className="desktop:mt-8 desktop:grid-cols-buy desktop:gap-4 tablet:mt-6 tablet:grid-cols-2 tablet:gap-2 rise-in mt-8 grid gap-4 [--step:4]">
            <Quantity value={quantity} onChange={setQuantity} />
            <button type="button" onClick={handleAdd} className={shopButton()}>
              <CartIcon width="18" height="17" />
              {t('product.add')}
            </button>
          </div>
        </section>
      </div>

      <section aria-labelledby="others" className="desktop:mt-28 mt-20">
        <h2 id="others" className="type-label text-slate">
          {t('product.others')}
        </h2>
        <ul className="tablet:gap-6 mt-6 flex flex-wrap gap-4">
          {PRODUCTS.filter((other) => other.slug !== slug).map((other) => (
            <li key={other.slug}>
              <KitLink href={shoePath(other.slug)} className="focus-ring rounded-box group block overflow-hidden">
                <img
                  src={picture(other.slug, 1, true)}
                  alt={t(`shoe.${other.slug}.name`)}
                  width="88"
                  height="88"
                  loading="lazy"
                  className="size-22 transition-transform group-hover:scale-110"
                />
              </KitLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

/** One shoe. The home page is the first one. */
function ProductPage() {
  const { t } = useAppTranslation('site');
  const { slug = 'fall' } = useParams();
  const product = productOf(slug);

  if (product) return <Shoe key={slug} product={product} />;
  return (
    <section className="column flex flex-col items-center gap-8 py-32 text-center">
      <h1 className="type-title text-ink">{t('product.none')}</h1>
      <KitLink href={FULL_ROUTES_PATH.SITE.COLLECTIONS} className={shopButton()}>
        {t('about.shop')}
      </KitLink>
    </section>
  );
}

export default ProductPage;
