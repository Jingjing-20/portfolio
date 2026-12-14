'use client';

import * as React from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

function splitGraphemes(text) {
  if (!text) return [];
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function ShimmeringText({
  text,
  duration = 1,
  wave = false,
  color = 'var(--color-neutral-500)',
  shimmeringColor = 'var(--color-neutral-300)',
  transition,
  className,
  style,
  ...props
}) {
  const ref = React.useRef(null);
  const inView = useInView(ref, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    const onVisibility = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const letters = React.useMemo(() => splitGraphemes(text), [text]);
  const count = Math.max(letters.length, 1);
  const stepDelay = duration / count;
  const repeatDelay = 0.05 * count;
  const shouldAnimate = !prefersReducedMotion && inView && isVisible;

  if (prefersReducedMotion) {
    return (
      <motion.span
        ref={ref}
        data-slot="shimmering-text"
        className={cn('inline-block', className)}
        style={{ color, ...style }}
        {...props}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <motion.span
      ref={ref}
      data-slot="shimmering-text"
      className={cn('inline-block', className)}
      style={style}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap items-baseline">
        {letters.map((char, index) => {
          const displayChar = char === ' ' ? '\u00A0' : char;
          return (
            <motion.span
              key={`${index}-${char}`}
              className="inline-block"
              animate={
                shouldAnimate
                  ? {
                      color: [color, shimmeringColor, color],
                      ...(wave
                        ? {
                            x: [0, 5, 0],
                            y: [0, -5, 0],
                            scale: [1, 1.1, 1],
                            rotate: [0, 15, 0],
                          }
                        : {}),
                    }
                  : { color }
              }
              transition={{
                duration,
                ease: 'easeInOut',
                repeat: shouldAnimate ? Infinity : 0,
                repeatDelay,
                delay: index * stepDelay,
                ...transition,
              }}
            >
              {displayChar}
            </motion.span>
          );
        })}
      </span>
    </motion.span>
  );
}

export { ShimmeringText };
export default ShimmeringText;
