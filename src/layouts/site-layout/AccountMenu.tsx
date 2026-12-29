import type { FC } from 'react';
import { useLocation } from 'react-router';

import { DropdownMenu } from '@components/ui';
import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useMyOrdersQuery } from '@hooks/queries';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

import { LogIn, LogOut, Package, UserPlus, UserRound } from 'lucide-react';

const ITEM = 'h-11 gap-3 px-3 font-medium';

/** Who is signed in, and their orders. A visitor finds the way to an account here. */
export const AccountMenu: FC = () => {
  const { t } = useAppTranslation('site');
  const { currentUser, isAuthed, signOut } = useAuth();
  const { pathname, search } = useLocation();
  const { data = [] } = useMyOrdersQuery(currentUser?.email);

  const name = currentUser?.name.trim() || currentUser?.email || '';
  const [initial] = name;
  /** Back to the page they were on, once they are in. */
  const next = `?next=${encodeURIComponent(pathname + search)}`;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenu.Trigger
        aria-label={isAuthed ? t('account.open', { name }) : t('account.guest')}
        className="tablet:size-12.5 hover:outline-orange size-8 shrink-0 cursor-pointer rounded-full outline-2 outline-transparent transition-colors"
      >
        <Conditional>
          <Conditional.If condition={isAuthed}>
            <span className="bg-ink type-menu flex size-full items-center justify-center rounded-full text-white uppercase">{initial}</span>
          </Conditional.If>
          <Conditional.Else>
            <span className="border-silver text-slate hover:text-ink flex size-full items-center justify-center rounded-full border border-dashed transition-colors">
              <UserRound aria-hidden className="tablet:size-5.5 size-4" />
            </span>
          </Conditional.Else>
        </Conditional>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content align="end" sideOffset={12} collisionPadding={16} className="shadow-menu rounded-box w-68 bg-white p-2">
        <DropdownMenu.Label className="px-3 py-2">
          <bdi className="type-strong text-fg block truncate">{isAuthed ? name : t('account.title')}</bdi>
          <span className="type-body text-fg-muted block">
            {isAuthed ? t('account.orders', { count: data.length }) : t('account.hint')}
          </span>
        </DropdownMenu.Label>
        <DropdownMenu.Separator />
        <Conditional>
          <Conditional.If condition={isAuthed}>
            <DropdownMenu.Item asChild className={ITEM}>
              <KitLink href={FULL_ROUTES_PATH.SITE.ORDERS}>
                <Package aria-hidden />
                {t('account.mine')}
              </KitLink>
            </DropdownMenu.Item>
            <DropdownMenu.Item onSelect={signOut} className={ITEM}>
              <LogOut aria-hidden className="rtl:-scale-x-100" />
              {t('account.signOut')}
            </DropdownMenu.Item>
          </Conditional.If>
          <Conditional.Else>
            <DropdownMenu.Item asChild className={ITEM}>
              <KitLink href={`${FULL_ROUTES_PATH.AUTH.SIGN_UP}${next}`}>
                <UserPlus aria-hidden />
                {t('account.signUp')}
              </KitLink>
            </DropdownMenu.Item>
            <DropdownMenu.Item asChild className={ITEM}>
              <KitLink href={`${FULL_ROUTES_PATH.AUTH.LOGIN}${next}`}>
                <LogIn aria-hidden className="rtl:-scale-x-100" />
                {t('account.signIn')}
              </KitLink>
            </DropdownMenu.Item>
          </Conditional.Else>
        </Conditional>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
};
