import type { CSSProperties, FC, KeyboardEvent } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import type { ProductSlug } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { CloseIcon, NextIcon, PreviousIcon } from '@assets/icons';
import { picture } from '@utils';

import { Thumbs } from './Thumbs';
import { useGallery } from './useGallery';

const STEP =
  'text-ink hover:text-orange focus-visible:outline-orange absolute top-1/2 flex size-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white outline-3 outline-transparent transition-colors';

const Large: FC<{ slug: ProductSlug; first: number }> = ({ slug, first }) => {
  const { t, isRTL } = useAppTranslation('site');
  const gallery = useGallery(first);
  const { view, from, step } = gallery;

  /** The arrow keys go the way they point. */
  const handleKeys = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowRight') step(isRTL ? -1 : 1);
    if (key === 'ArrowLeft') step(isRTL ? 1 : -1);
  };

  return (
    <div onKeyDown={handleKeys}>
      <DialogPrimitive.Close
        aria-label={t('nav.close')}
        className="hover:text-orange focus-visible:outline-orange ms-auto -me-2 block cursor-pointer rounded-sm p-2 text-white transition-colors outline-none focus-visible:outline-2"
      >
        <CloseIcon width="20" height="21" />
      </DialogPrimitive.Close>
      <div className="relative mt-6">
        <div className="rounded-picture aspect-square overflow-hidden">
          <img
            key={view}
            src={picture(slug, view)}
            alt={t('product.view', { number: view })}
            width="1000"
            height="1000"
            className="step-in size-full object-cover"
            style={{ '--from': isRTL ? -from : from } as CSSProperties}
          />
        </div>
        <button type="button" aria-label={t('product.previous')} onClick={() => step(-1)} className={`${STEP} -start-7`}>
          <PreviousIcon className="rtl:-scale-x-100" />
        </button>
        <button type="button" aria-label={t('product.next')} onClick={() => step(1)} className={`${STEP} -end-7`}>
          <NextIcon className="rtl:-scale-x-100" />
        </button>
      </div>
      <Thumbs slug={slug} gallery={gallery} className="mx-auto mt-10 w-112" />
    </div>
  );
};

type LightboxProps = {
  slug: ProductSlug;
  name: string;
  first: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClosed: () => void;
};

/** The pictures, large, over the darkened page. */
export const Lightbox: FC<LightboxProps> = ({ slug, name, first, open, onOpenChange, onClosed }) => {
  const { t } = useAppTranslation('site');

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="veil bg-overlay fixed inset-0 z-50 grid place-items-center overflow-y-auto py-8">
          <DialogPrimitive.Content aria-describedby={undefined} onCloseAutoFocus={onClosed} className="lightbox outline-none">
            <DialogPrimitive.Title className="sr-only">{t('product.pictures', { name })}</DialogPrimitive.Title>
            <Large slug={slug} first={first} />
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
