import { useState } from 'react';

import { VIEWS } from '@constants';

/** Which picture shows, and the side it came in from. */
export const useGallery = (first = 0) => {
  const [{ index, from }, setPlace] = useState({ index: first, from: 1 });

  const step = (by: 1 | -1) => setPlace((last) => ({ index: (last.index + by + VIEWS.length) % VIEWS.length, from: by }));
  const pick = (next: number) => setPlace((last) => ({ index: next, from: next < last.index ? -1 : 1 }));
  return { index, view: VIEWS[index] ?? 1, from, step, pick };
};

export type GalleryState = ReturnType<typeof useGallery>;
