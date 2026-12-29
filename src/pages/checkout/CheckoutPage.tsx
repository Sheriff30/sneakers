import { type FC, useState } from 'react';

import { FormProvider, useForm } from 'react-hook-form';

import { Conditional } from '@components/utils';

import type { Address } from '@app-types';

import { KitLink } from '@contexts';
import { usePlaceOrderMutation } from '@hooks/mutations';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { dollars, formResolver, productOf, totalOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { CheckoutField, type CheckoutMessages, checkoutSchema, OrderLines } from '@views/checkout';
import { shopButton, useCart } from '@views/shop';

const { SITE, AUTH } = FULL_ROUTES_PATH;
const PAIR = 'tablet:grid-cols-2 mt-5 grid gap-x-6 gap-y-5';

type Placed = { number: number; total: number; name: string };

/** It worked: the order's number, and where to find it again. */
const Done: FC<{ placed: Placed }> = ({ placed: { number, total, name } }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { isAuthed } = useAuth();

  return (
    <section role="status" className="column tablet:pt-24 flex flex-col items-center pt-16 text-center">
      <img src="/shoes/fall-4.jpg" alt="" width="1000" height="1000" className="rounded-picture rise-in aspect-square w-60 object-cover" />
      <h1 className="type-title text-ink rise-in mt-10 [--step:1]">{t('done.title', { name })}</h1>
      <p className="type-body text-slate rise-in mt-4 [--step:2]">{t('done.text', { number, total: dollars(total, language) })}</p>
      <Conditional>
        <Conditional.If condition={isAuthed}>
          <KitLink href={SITE.ORDERS} className={shopButton({ className: 'mt-8' })}>
            {t('done.mine')}
          </KitLink>
        </Conditional.If>
        <Conditional.Else>
          <p className="type-body text-slate mt-1">{t('done.account')}</p>
          <KitLink href={`${AUTH.SIGN_UP}?next=${SITE.ORDERS}`} className={shopButton({ className: 'mt-8' })}>
            {t('account.signUp')}
          </KitLink>
        </Conditional.Else>
      </Conditional>
      <KitLink href={SITE.COLLECTIONS} className="type-strong text-ink focus-ring mt-6 rounded-xs underline underline-offset-4">
        {t('done.home')}
      </KitLink>
    </section>
  );
};

/** Where the order goes, next to what is in it. */
function CheckoutPage() {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { currentUser, isAuthed } = useAuth();
  const { lines, clear } = useCart();
  const place = usePlaceOrderMutation();
  /** One id per visit, so pressing again after a lost answer can't order twice. */
  const [id] = useState(() => crypto.randomUUID());
  const [placed, setPlaced] = useState<Placed | null>(null);
  const form = useForm<Address>({
    defaultValues: { name: currentUser?.name ?? '', email: currentUser?.email ?? '', address: '', city: '', zip: '', country: '' },
    resolver: formResolver<Address>(checkoutSchema(t('checkout', { returnObjects: true }) as unknown as CheckoutMessages)),
    mode: 'onTouched',
  });
  const isBusy = (place.error as { message?: string } | null)?.message === 'busy';

  const handleSubmit = form.handleSubmit((details) =>
    place.mutate(
      { id, isGuest: !isAuthed, ...details, items: lines },
      {
        onSuccess: (order) => {
          setPlaced({ ...order, name: details.name.split(' ')[0] ?? '' });
          clear();
          window.scrollTo(0, 0);
        },
      },
    ),
  );

  if (placed) return <Done placed={placed} />;
  if (!lines.length) {
    return (
      <section className="column flex flex-col items-center gap-8 py-32 text-center">
        <h1 className="type-title text-ink">{t('cart.empty')}</h1>
        <KitLink href={SITE.COLLECTIONS} className={shopButton()}>
          {t('about.shop')}
        </KitLink>
      </section>
    );
  }
  return (
    <section className="column tablet:pt-20 pt-12">
      <h1 className="type-title text-ink">{t('checkout.title')}</h1>
      <p className="type-body text-slate mt-4">{t('checkout.text')}</p>
      <div className="desktop:grid-cols-checkout desktop:gap-16 mt-12 grid items-start gap-12">
        <FormProvider {...form}>
          <form id="checkout" noValidate onSubmit={(event) => void handleSubmit(event)}>
            <h2 className="type-menu text-ink">{t('checkout.contact')}</h2>
            <div className={PAIR}>
              <CheckoutField name="name" label={t('checkout.name')} placeholder={t('checkout.namePlaceholder')} autoComplete="name" />
              <CheckoutField name="email" label={t('checkout.email')} type="email" autoComplete="email" dir="ltr" />
            </div>
            <h2 className="type-menu text-ink mt-12">{t('checkout.shipping')}</h2>
            <div className={PAIR}>
              <CheckoutField
                name="address"
                label={t('checkout.address')}
                placeholder={t('checkout.addressPlaceholder')}
                autoComplete="street-address"
                className="tablet:col-span-2"
              />
              <CheckoutField
                name="city"
                label={t('checkout.city')}
                placeholder={t('checkout.cityPlaceholder')}
                autoComplete="address-level2"
              />
              <CheckoutField name="zip" label={t('checkout.zip')} autoComplete="postal-code" dir="ltr" />
              <CheckoutField
                name="country"
                label={t('checkout.country')}
                placeholder={t('checkout.countryPlaceholder')}
                autoComplete="country-name"
              />
            </div>
          </form>
        </FormProvider>

        <aside className="bg-mist rounded-picture tablet:p-8 px-6 py-8">
          <h2 className="type-menu text-ink mb-6">{t('checkout.summary')}</h2>
          <OrderLines lines={lines.map((line) => ({ ...line, price: productOf(line.slug)?.price ?? 0 }))} />
          <dl className="border-line type-body text-slate mt-6 flex flex-col gap-2 border-t pt-6">
            <div className="flex justify-between">
              <dt>{t('checkout.shippingCost')}</dt>
              <dd className="text-ink">{t('checkout.free')}</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt>{t('checkout.total')}</dt>
              <dd className="type-price text-ink">{dollars(totalOf(lines), language)}</dd>
            </div>
          </dl>
          <Conditional.If condition={place.isError}>
            <p role="alert" className="type-body text-danger mt-4">
              {t(isBusy ? 'checkout.busy' : 'checkout.failed')}
            </p>
          </Conditional.If>
          <button type="submit" form="checkout" disabled={place.isPending} className={shopButton({ className: 'mt-6 w-full' })}>
            {t('checkout.place')}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default CheckoutPage;
