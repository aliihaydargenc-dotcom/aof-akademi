import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'border-[color-mix(in_srgb,var(--accent)_30%,var(--line))] bg-[var(--wash)] text-[var(--accent)]',
        amber: 'border-[color-mix(in_srgb,var(--amber)_35%,var(--line))] bg-[var(--amber-wash)] text-[var(--amber)]',
        success: 'border-[color-mix(in_srgb,var(--good)_35%,var(--line))] bg-[color-mix(in_srgb,var(--good)_12%,var(--surface))] text-[var(--good)]',
        danger: 'border-[color-mix(in_srgb,var(--bad)_35%,var(--line))] bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))] text-[var(--bad)]',
        outline: 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
