import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { VIEWS } from '@constants';
import { cn, picture } from '@utils';

import type { GalleryState } from './useGallery';

type ThumbsProps = { slug: string; gallery: GalleryState; className?: string };

/** The four small pictures. The one that shows is pale, with an orange edge. */
export const Thumbs: FC<ThumbsProps> = ({ slug, gallery, className }) => {
  const { t } = useAppTranslation('site');

  return (
    <ul className={cn('flex justify-between', className)}>
      {VIEWS.map((view, index) => (
        <li key={view}>
          <button
            type="button"
            aria-label={t('product.view', { number: view })}
            aria-current={index === gallery.index}
            onClick={() => gallery.pick(index)}
            className="group rounded-box aria-[current=true]:outline-orange focus-visible:outline-ink block size-22 cursor-pointer overflow-hidden bg-white outline-2 -outline-offset-2 outline-transparent"
          >
            <img
              src={picture(slug, view, true)}
              alt=""
              width="88"
              height="88"
              className="size-full transition-opacity group-hover:opacity-50 group-aria-[current=true]:opacity-25"
            />
          </button>
        </li>
      ))}
    </ul>
  );
};
