import { cva } from 'class-variance-authority';

/** The design's orange button, paler under the pointer. */
export const shopButton = cva(
  'type-strong rounded-box bg-orange text-ink shadow-glow hover:bg-orange-soft focus-ring flex h-14 cursor-pointer items-center justify-center gap-4 px-8 transition-colors disabled:pointer-events-none disabled:opacity-60',
);
