import { type CSSProperties, type FC, type RefObject, useRef, useState } from 'react';

import type { ProductSlug } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { NextIcon, PreviousIcon } from '@assets/icons';
import { picture } from '@utils';

import { Lightbox } from './Lightbox';
import { Thumbs } from './Thumbs';
import { useGallery } from './useGallery';

const STEP =
  'text-ink hover:text-orange focus-ring desktop:hidden tablet:mx-3.25 absolute top-1/2 mx-4 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white transition-colors';

type GalleryProps = { slug: ProductSlug; name: string; pictureRef: RefObject<HTMLImageElement | null> };

/** The shoe's pictures: arrows on a phone, small pictures and a large view on a computer. */
export const Gallery: FC<GalleryProps> = ({ slug, name, pictureRef }) => {
  const { t, isRTL } = useAppTranslation('site');
  const gallery = useGallery();
  const [isLarge, setIsLarge] = useState(false);
  const { index, view, from, step } = gallery;
  const zoomRef = useRef<HTMLButtonElement>(null);
  const handleClosed = () => zoomRef.current?.focus();

  return (
    <div>
      <div className="max-tablet:-mx-6 tablet:rounded-picture desktop:h-111.25 tablet:h-72.5 relative h-75 overflow-hidden">
        <img
          key={view}
          ref={pictureRef}
          src={picture(slug, view)}
          alt={t('product.view', { number: view })}
          width="1000"
          height="1000"
          fetchPriority="high"
          className="step-in tablet:max-desktop:object-[50%_66%] size-full object-cover"
          style={{ '--from': isRTL ? -from : from } as CSSProperties}
        />
        <button
          ref={zoomRef}
          type="button"
          aria-label={t('product.zoom')}
          onClick={() => setIsLarge(true)}
          className="max-desktop:hidden rounded-picture focus-visible:outline-ink absolute inset-0 cursor-zoom-in -outline-offset-4 outline-transparent focus-visible:outline-3"
        />
        <button type="button" aria-label={t('product.previous')} onClick={() => step(-1)} className={`${STEP} start-0`}>
          <PreviousIcon className="h-3.5 rtl:-scale-x-100" />
        </button>
        <button type="button" aria-label={t('product.next')} onClick={() => step(1)} className={`${STEP} end-0`}>
          <NextIcon className="h-3.5 rtl:-scale-x-100" />
        </button>
      </div>
      <Thumbs slug={slug} gallery={gallery} className="max-desktop:hidden mt-8" />
      <Lightbox slug={slug} name={name} first={index} open={isLarge} onOpenChange={setIsLarge} onClosed={handleClosed} />
    </div>
  );
};
