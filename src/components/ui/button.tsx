'use client';

import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-50 min-h-[44px] min-w-[44px] cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--button)] text-[var(--button-ink)] hover:opacity-92 px-4 py-2.5',
        secondary: 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--wash)] px-4 py-2.5',
        amber: 'bg-[var(--amber)] text-white hover:opacity-92 px-4 py-2.5',
        success: 'bg-[var(--good)] text-white hover:opacity-92 px-4 py-2.5',
        danger: 'border border-[var(--bad)] text-[var(--bad)] bg-[var(--surface)] hover:bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))] px-4 py-2.5',
        ghost: 'text-[var(--accent)] hover:bg-[var(--wash)] px-3 py-2',
      },
      size: {
        default: 'text-[15px]',
        sm: 'text-[13.5px] px-3 py-2',
        lg: 'text-[16px] px-5 py-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export type ButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton> &
  VariantProps<typeof buttonVariants>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <BaseButton
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = 'Button';

export { buttonVariants };
