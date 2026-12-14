'use client';

import * as React from 'react';
import { flushSync } from 'react-dom';

function resolveSystemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeToggler({
  theme,
  resolvedTheme,
  setTheme,
  direction = 'ltr',
  onImmediateChange,
  children,
}) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const effective = mounted ? (theme ?? 'system') : 'system';
  const resolved = mounted ? (resolvedTheme ?? 'light') : 'light';

  const toggleTheme = React.useCallback(
    (nextTheme) => {
      onImmediateChange?.(nextTheme);

      const nextResolved =
        nextTheme === 'system' ? resolveSystemTheme() : nextTheme;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (
        nextResolved === resolved ||
        prefersReducedMotion ||
        typeof document === 'undefined' ||
        typeof document.startViewTransition !== 'function'
      ) {
        setTheme(nextTheme);
        return;
      }

      const root = document.documentElement;
      root.dataset.themeWipe = direction;

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          root.classList.toggle('dark', nextResolved === 'dark');
          root.setAttribute('data-theme', nextResolved);
        });
      });

      transition.finished
        .catch(() => {})
        .finally(() => {
          delete root.dataset.themeWipe;
          setTheme(nextTheme);
        });
    },
    [direction, onImmediateChange, resolved, setTheme]
  );

  if (typeof children === 'function') {
    return children({ resolved, effective, toggleTheme });
  }

  return children;
}

export { ThemeToggler };
export default ThemeToggler;
