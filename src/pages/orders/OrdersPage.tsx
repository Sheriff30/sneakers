import { Spinner } from '@components/ui';
import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useMyOrdersQuery } from '@hooks/queries';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { dollars, longDay } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { OrderLines } from '@views/checkout';
import { shopButton } from '@views/shop';

/** The signed-in buyer's own orders. */
function OrdersPage() {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { currentUser } = useAuth();
  const { data, isPending, isError, refetch } = useMyOrdersQuery(currentUser?.email);

  return (
    <section className="column tablet:pt-20 max-w-180 pt-12">
      <h1 className="type-title text-ink">{t('orders.title')}</h1>
      <Conditional.If condition={isPending}>
        <Spinner size="lg" className="mx-auto my-24" />
      </Conditional.If>
      <Conditional.If condition={isError}>
        <div role="alert" className="mt-10 flex flex-col items-start gap-6">
          <p className="type-body text-slate">{t('orders.failed')}</p>
          <button type="button" onClick={() => void refetch()} className={shopButton()}>
            {t('orders.retry')}
          </button>
        </div>
      </Conditional.If>
      <Conditional.If condition={data?.length === 0}>
        <div className="mt-6 flex flex-col items-start gap-8">
          <p className="type-body text-slate">{t('orders.none')}</p>
          <KitLink href={FULL_ROUTES_PATH.SITE.COLLECTIONS} className={shopButton()}>
            {t('about.shop')}
          </KitLink>
        </div>
      </Conditional.If>
      <ul className="mt-10 flex flex-col gap-8">
        {data?.map(({ id, number, total, createdAt, items }) => (
          <li key={id} className="border-line rounded-picture tablet:p-8 border p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-6">
              <h2 className="type-menu text-ink">{t('orders.number', { number })}</h2>
              <time dateTime={createdAt} className="type-body text-slate">
                {longDay(createdAt, language)}
              </time>
            </div>
            <OrderLines lines={items} />
            <p className="border-line mt-6 flex items-baseline justify-between border-t pt-5">
              <span className="type-body text-slate">{t('checkout.total')}</span>
              <span className="type-price text-ink">{dollars(total, language)}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrdersPage;
