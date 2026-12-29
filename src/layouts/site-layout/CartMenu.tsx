import { type FC, useState } from 'react';

import * as PopoverPrimitive from '@radix-ui/react-popover';

import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { BinIcon, CartIcon } from '@assets/icons';
import { dollars, picture, productOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { CART_BUTTON_ID, shoePath, shopButton, useCart } from '@views/shop';

/** The cart: how many are in it, and what they are. */
export const CartMenu: FC = () => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { lines, count, remove } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const handlePick = () => setIsOpen(false);

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
      <PopoverPrimitive.Trigger
        id={CART_BUTTON_ID}
        aria-label={t('cart.open', { count })}
        className="text-slate hover:text-ink data-[state=open]:text-ink focus-ring relative -m-2.5 cursor-pointer rounded-sm p-2.5 transition-colors"
      >
        <CartIcon />
        <Conditional.If condition={count > 0}>
          <span
            key={count}
            aria-hidden
            className="type-count hop bg-orange text-ink absolute end-0.5 top-1 h-3.25 min-w-4.75 rounded-full px-1.5 text-center"
          >
            {count}
          </span>
        </Conditional.If>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="center"
          sideOffset={28}
          collisionPadding={8}
          aria-label={t('cart.title')}
          className="veil shadow-menu rounded-box z-40 flex min-h-64 w-90 max-w-(--radix-popover-content-available-width) flex-col bg-white outline-none"
        >
          <h2 className="type-strong text-ink border-line border-b px-6 pt-6 pb-6">{t('cart.title')}</h2>
          <Conditional>
            <Conditional.If condition={lines.length === 0}>
              <p className="type-strong text-slate m-auto">{t('cart.empty')}</p>
            </Conditional.If>
            <Conditional.Else>
              <div className="px-6 pt-6 pb-8">
                <ul className="flex max-h-80 flex-col gap-5 overflow-y-auto">
                  {lines.map(({ slug, quantity }) => {
                    const name = t(`shoe.${slug}.name`);
                    const price = productOf(slug)?.price ?? 0;
                    return (
                      <li key={slug} className="flex items-center gap-4">
                        <img src={picture(slug, 1, true)} alt="" width="50" height="50" className="size-12.5 rounded-sm" />
                        <p className="type-body text-slate min-w-0 grow">
                          <KitLink
                            href={shoePath(slug)}
                            onClick={handlePick}
                            className="hover:text-ink focus-ring block truncate rounded-xs"
                          >
                            {name}
                          </KitLink>
                          <span>
                            {dollars(price, language)} x {quantity}
                          </span>{' '}
                          <span className="text-ink ms-1 font-bold">{dollars(price * quantity, language)}</span>
                        </p>
                        <button
                          type="button"
                          aria-label={t('cart.remove', { name })}
                          onClick={() => remove(slug)}
                          className="text-silver hover:text-ink focus-ring -mx-2 cursor-pointer rounded-sm p-2 transition-colors"
                        >
                          <BinIcon />
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <KitLink
                  href={FULL_ROUTES_PATH.SITE.CHECKOUT}
                  onClick={handlePick}
                  className={shopButton({ className: 'mt-6 w-full shadow-none' })}
                >
                  {t('cart.checkout')}
                </KitLink>
              </div>
            </Conditional.Else>
          </Conditional>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
};
