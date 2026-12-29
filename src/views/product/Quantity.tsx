import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { MinusIcon, PlusIcon } from '@assets/icons';
import { MOST_OF_ONE } from '@constants';

const BUTTON =
  'text-orange hover:text-orange-soft focus-ring rounded-box flex h-full w-12 cursor-pointer items-center justify-center transition-colors disabled:cursor-default';

type QuantityProps = { value: number; onChange: (value: number) => void };

export const Quantity: FC<QuantityProps> = ({ value, onChange }) => {
  const { t } = useAppTranslation('site');

  return (
    <div role="group" aria-label={t('product.quantity')} className="bg-mist rounded-box flex h-14 items-center justify-between">
      <button type="button" aria-label={t('product.less')} disabled={value === 0} onClick={() => onChange(value - 1)} className={BUTTON}>
        <MinusIcon />
      </button>
      <output className="type-strong text-ink">{value}</output>
      <button
        type="button"
        aria-label={t('product.more')}
        disabled={value === MOST_OF_ONE}
        onClick={() => onChange(value + 1)}
        className={BUTTON}
      >
        <PlusIcon />
      </button>
    </div>
  );
};
