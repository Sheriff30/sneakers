import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { picture } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { Reveal, shopButton } from '@views/shop';

const FACTS = ['sole', 'suede', 'repair'] as const;
const MAIL = 'hello@sneakers.example';
const PHONE = '+1 503 555 0142';

/** Who makes the shoe, and how to reach them. */
function AboutPage() {
  const { t } = useAppTranslation('site');

  const lines = [
    { key: 'mail', value: <a href={`mailto:${MAIL}`}>{MAIL}</a> },
    { key: 'phone', value: <a href={`tel:${PHONE.replaceAll(' ', '')}`}>{PHONE}</a> },
    { key: 'place', value: t('contact.address') },
  ] as const;

  return (
    <div className="column tablet:pt-20 pt-12">
      <section className="desktop:grid-cols-2 desktop:items-center desktop:gap-24 grid gap-12">
        <div>
          <h1 className="type-title text-ink rise-in">{t('about.title')}</h1>
          <p className="type-body text-slate rise-in mt-6 max-w-120 [--step:1]">{t('about.text')}</p>
          <KitLink href={FULL_ROUTES_PATH.SITE.COLLECTIONS} className={shopButton({ className: 'rise-in mt-8 w-fit [--step:2]' })}>
            {t('about.shop')}
          </KitLink>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src={picture('fall', 3)}
            alt=""
            width="1000"
            height="1000"
            className="rounded-picture rise-in mt-12 aspect-3/4 object-cover [--step:1]"
          />
          <img
            src={picture('midnight', 2)}
            alt=""
            width="1000"
            height="1000"
            className="rounded-picture rise-in aspect-3/4 object-cover [--step:3]"
          />
        </div>
      </section>

      <ul className="border-line tablet:grid-cols-3 desktop:mt-28 mt-20 grid gap-10 border-t pt-12">
        {FACTS.map((fact, index) => (
          <li key={fact}>
            <Reveal step={index}>
              <h2 className="type-menu text-ink">{t(`about.facts.${fact}.name`)}</h2>
              <p className="type-body text-slate mt-3">{t(`about.facts.${fact}.text`)}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="bg-mist rounded-picture desktop:mt-28 desktop:grid-cols-2 desktop:p-16 tablet:p-10 mt-20 grid scroll-mt-8 gap-10 px-6 py-10"
      >
        <div>
          <h2 id="contact-title" className="type-title text-ink">
            {t('contact.title')}
          </h2>
          <p className="type-body text-slate mt-4 max-w-100">{t('contact.text')}</p>
        </div>
        <dl className="flex flex-col gap-5">
          {lines.map(({ key, value }) => (
            <div key={key} className="border-line flex flex-wrap justify-between gap-x-8 gap-y-1 border-b pb-5 last:border-b-0">
              <dt className="type-body text-slate">{t(`contact.${key}`)}</dt>
              <dd dir="ltr" className="type-strong text-ink [&_a:hover]:underline">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export default AboutPage;
