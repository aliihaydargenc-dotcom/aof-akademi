'use client';

import * as React from 'react';
import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cn } from '../../lib/utils';

export function Progress({
  value,
  max = 100,
  className,
  indicatorClassName,
  label,
}: {
  value: number;
  max?: number;
  className?: string;
  indicatorClassName?: string;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(max, Number.isFinite(value) ? value : 0));
  return (
    <BaseProgress.Root value={clamped} max={max} aria-label={label} className={cn('w-full', className)}>
      <BaseProgress.Track className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
        <BaseProgress.Indicator
          className={cn(
            'h-full rounded-full bg-[var(--accent)] transition-[width] duration-200',
            indicatorClassName,
          )}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
