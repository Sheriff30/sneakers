import { type FC, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { KitLink, useSetLanguage } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { CloseIcon, MenuIcon, SneakersLogo } from '@assets/icons';
import { FULL_ROUTES_PATH } from '@routes';

import { AccountMenu } from './AccountMenu';
import { CartMenu } from './CartMenu';
import { SiteLinks } from './SiteLinks';

const LINK =
  "type-link focus-ring text-slate hover:text-ink aria-[current]:text-ink relative flex h-full items-center transition-colors after:absolute after:inset-x-0 after:-bottom-8 after:h-1 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:content-[''] hover:after:scale-x-100 aria-[current]:after:scale-x-100 rtl:after:origin-right";
const LANGUAGE = 'type-link focus-ring text-slate hover:text-ink cursor-pointer rounded-xs transition-colors';

export const SiteHeader: FC = () => {
  const { t, currentLanguage } = useAppTranslation('site');
  const setLanguage = useSetLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const other = currentLanguage === 'ar' ? 'en' : 'ar';
  const handleLanguage = () => setLanguage(other);
  const handlePick = () => setIsOpen(false);

  return (
    <header className="max-tablet:border-line max-tablet:border-b">
      <div className="column tablet:border-line tablet:h-27.75 tablet:border-b tablet:pt-7 tablet:pb-8 relative flex h-16.75 items-center">
        <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
          <DialogPrimitive.Trigger
            aria-label={t('nav.menu')}
            className="focus-ring text-slate hover:text-ink desktop:hidden -m-3 me-1 cursor-pointer rounded-sm p-3 transition-colors"
          >
            <MenuIcon />
          </DialogPrimitive.Trigger>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="veil bg-overlay desktop:hidden fixed inset-0 z-50" />
            <DialogPrimitive.Content
              aria-describedby={undefined}
              className="drawer desktop:hidden fixed inset-y-0 start-0 z-50 w-62.5 overflow-y-auto bg-white p-6 outline-none"
            >
              <DialogPrimitive.Title className="sr-only">{t('nav.menu')}</DialogPrimitive.Title>
              <DialogPrimitive.Close
                aria-label={t('nav.close')}
                className="focus-ring text-slate hover:text-ink -m-3 block cursor-pointer rounded-sm p-3 transition-colors"
              >
                <CloseIcon />
              </DialogPrimitive.Close>
              <nav aria-label={t('nav.main')} className="mt-13.5">
                <SiteLinks
                  className="flex flex-col gap-6"
                  linkClassName="type-menu text-ink hover:text-orange focus-ring rounded-xs transition-colors"
                  onPick={handlePick}
                />
              </nav>
              <button type="button" lang={other} onClick={handleLanguage} className={`${LANGUAGE} mt-10`}>
                {t('nav.language')}
              </button>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} aria-label={t('nav.logo')} className="focus-ring text-ink rounded-xs">
          <SneakersLogo />
        </KitLink>
        <nav aria-label={t('nav.main')} className="max-desktop:hidden ms-14 h-full">
          <SiteLinks className="flex h-full gap-8" linkClassName={LINK} />
        </nav>

        <div className="tablet:gap-11.5 ms-auto flex items-center gap-5.5">
          <button type="button" lang={other} onClick={handleLanguage} className={`${LANGUAGE} max-desktop:hidden -me-4`}>
            {t('nav.language')}
          </button>
          <CartMenu />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
};
