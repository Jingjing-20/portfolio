'use client';

import * as React from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const DEFAULT_TRANSITION = {
  duration: 0.2,
  ease: [0.4, 0, 0.2, 1],
};

function SwappingText({
  text,
  duration = 2000,
  delay = 0,
  direction = 'up',
  stagger = 0.04,
  transition = DEFAULT_TRANSITION,
  className,
  ...props
}) {
  const isArray = Array.isArray(text);
  const items = React.useMemo(
    () => (isArray ? (text.length > 0 ? text : ['']) : [text ?? '']),
    [isArray, text]
  );

  const [index, setIndex] = React.useState(0);
  const [prevText, setPrevText] = React.useState(items[0]);
  const [currentText, setCurrentText] = React.useState(items[0]);
  const [hasStartedDelay, setHasStartedDelay] = React.useState(delay <= 0);
  const [isVisible, setIsVisible] = React.useState(true);

  const containerRef = React.useRef(null);
  const inView = useInView(containerRef, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  // Pause while document tab is hidden
  React.useEffect(() => {
    const onVisibility = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Optional initial delay before first array swap
  React.useEffect(() => {
    if (!isArray || delay <= 0) {
      setHasStartedDelay(true);
      return;
    }
    setHasStartedDelay(false);
    const t = setTimeout(() => setHasStartedDelay(true), delay);
    return () => clearTimeout(t);
  }, [isArray, delay, items]);

  // Cycle array every `duration` ms while visible and on screen
  React.useEffect(() => {
    if (!isArray || items.length <= 1 || !hasStartedDelay || !inView || !isVisible) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, duration);
    return () => clearInterval(timer);
  }, [isArray, items.length, duration, hasStartedDelay, inView, isVisible]);

  // Reset index when text prop array changes
  React.useEffect(() => {
    if (!isArray) {
      const next = text ?? '';
      if (next !== currentText) {
        setPrevText(currentText);
        setCurrentText(next);
      }
    } else {
      const next = items[index] ?? '';
      if (next !== currentText) {
        setPrevText(currentText);
        setCurrentText(next);
      }
    }
  }, [isArray, text, items, index, currentText]);

  const maxLen = Math.max(prevText.length, currentText.length);
  const outY = direction === 'down' ? '0.5em' : '-0.5em';
  const inY = direction === 'down' ? '-0.5em' : '0.5em';

  // Compute stagger index for changed character slots
  let changedCursor = 0;
  const slots = Array.from({ length: maxLen }, (_, i) => {
    const prevChar = prevText[i] ?? '';
    const nextChar = currentText[i] ?? '';
    const isUnchanged = prevChar === nextChar && nextChar !== '';
    const staggerDelay = isUnchanged ? 0 : changedCursor++ * stagger;
    return { i, nextChar, isUnchanged, staggerDelay };
  });

  if (prefersReducedMotion) {
    return (
      <span
        ref={containerRef}
        data-slot="swapping-text"
        className={cn('inline-block', className)}
        {...props}
      >
        {currentText}
      </span>
    );
  }

  return (
    <span
      ref={containerRef}
      data-slot="swapping-text"
      className={cn('inline-flex items-baseline whitespace-pre', className)}
      {...props}
    >
      <span className="sr-only">{currentText}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {slots.map(({ i, nextChar, isUnchanged, staggerDelay }) => {
          // Display non-breaking space for spaces so layout preserves word spacing
          const displayChar = nextChar === ' ' ? '\u00A0' : nextChar;

          if (isUnchanged) {
            return (
              <motion.span
                key={`slot-${i}`}
                layout="position"
                transition={transition}
                className="inline-block"
              >
                {displayChar}
              </motion.span>
            );
          }

          return (
            <motion.span
              key={`slot-${i}`}
              layout
              initial={false}
              animate={{
                width: nextChar === '' ? 0 : 'auto',
                opacity: nextChar === '' ? 0 : 1,
              }}
              transition={{ ...transition, delay: staggerDelay }}
              className="relative inline-flex justify-center overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {nextChar !== '' && (
                  <motion.span
                    key={`${i}-${nextChar}`}
                    initial={{ y: inY, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: outY, opacity: 0, filter: 'blur(4px)' }}
                    transition={{ ...transition, delay: staggerDelay }}
                    className="inline-block"
                  >
                    {displayChar}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.span>
          );
        })}
      </span>
    </span>
  );
}

export { SwappingText };
export default SwappingText;
