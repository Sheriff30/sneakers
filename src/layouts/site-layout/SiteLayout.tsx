import { Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';

import { Spinner } from '@components/ui';

import { Toaster } from '@components/shared';

import { useAppTranslation } from '@hooks/shared';

import { SiteHeader } from './SiteHeader';

/** The site's frame: the header, the page and a word at the end. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const { t } = useAppTranslation('site');

  return (
    <>
      <Toaster />
      <a
        href="#main"
        className="bg-ink focus-ring type-link sr-only z-50 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('nav.skip')}
      </a>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="grow outline-none">
          <Suspense
            fallback={
              <div className="flex h-dvh items-center justify-center">
                <Spinner size="lg" />
              </div>
            }
          >
            <div key={pathname} className="page-in">
              <Outlet />
            </div>
          </Suspense>
        </main>
        <footer className="column text-slate desktop:pt-28 pt-20 pb-8 text-center text-sm">
          {t('nav.demo')}
          <span lang="en" dir="ltr" className="mt-1 block">
            Made with love by Sherif Fouad
          </span>
        </footer>
      </div>
      <ScrollRestoration />
    </>
  );
}
