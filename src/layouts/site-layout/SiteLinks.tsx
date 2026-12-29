import type { FC } from 'react';
import { useLocation } from 'react-router';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

const { SITE } = FULL_ROUTES_PATH;
const LINKS = [
  { key: 'collections', href: SITE.COLLECTIONS },
  { key: 'men', href: SITE.MEN },
  { key: 'women', href: SITE.WOMEN },
  { key: 'about', href: SITE.ABOUT },
  { key: 'contact', href: `${SITE.ABOUT}#contact` },
] as const;

type SiteLinksProps = { className: string; linkClassName: string; onPick?: () => void };

/** The shop's pages, for the header and the drawer. */
export const SiteLinks: FC<SiteLinksProps> = ({ className, linkClassName, onPick }) => {
  const { t } = useAppTranslation('site');
  const { pathname, hash } = useLocation();

  return (
    <ul className={className}>
      {LINKS.map(({ key, href }) => (
        <li key={key} className="h-full">
          <KitLink href={href} onClick={onPick} aria-current={pathname + hash === href ? 'page' : undefined} className={linkClassName}>
            {t(`nav.${key}`)}
          </KitLink>
        </li>
      ))}
    </ul>
  );
};
