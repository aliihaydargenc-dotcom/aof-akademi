'use client';

import { useMemo } from 'react';
import katex from 'katex';

export function MathDisplay({
  tex,
  display = true,
  className = '',
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const { html, error } = useMemo(() => {
    try {
      return {
        html: katex.renderToString(tex, {
          displayMode: display,
          throwOnError: false,
          strict: 'ignore',
        }),
        error: '',
      };
    } catch (err) {
      return {
        html: '',
        error: err instanceof Error ? err.message : 'Formül işlenemedi.',
      };
    }
  }, [tex, display]);

  if (error) {
    return (
      <span className={`font-mono text-sm text-[var(--bad)] ${className}`}>
        {tex} ({error})
      </span>
    );
  }

  return (
    <span
      className={`katex-wrap ${display ? 'block overflow-x-auto py-2' : 'inline-block'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
