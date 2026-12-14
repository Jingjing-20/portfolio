'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Slot } from '@/components/animate-ui/primitives/animate/slot';
import { getStrictContext } from '@/lib/get-strict-context';
import { cn } from '@/lib/utils';

const [RippleButtonProvider, useRippleButton] = getStrictContext('RippleButtonContext');

const DEFAULT_BUTTON_TRANSITION = {
  type: 'spring',
  stiffness: 550,
  damping: 30,
  restSpeed: 10,
};

const DEFAULT_RIPPLE_TRANSITION = {
  duration: 0.6,
  ease: 'easeOut',
};

function RippleButton({
  hoverScale = 1,
  tapScale = 0.97,
  transition = DEFAULT_BUTTON_TRANSITION,
  asChild = false,
  className,
  onClick,
  children,
  ...props
}) {
  const [ripples, setRipples] = React.useState([]);
  const buttonRef = React.useRef(null);
  const nextIdRef = React.useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const createRipple = React.useCallback((event) => {
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const isKeyboard = event.clientX === 0 && event.clientY === 0;
    const x = isKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = isKeyboard ? rect.height / 2 : event.clientY - rect.top;

    const id = ++nextIdRef.current;
    setRipples((prev) => [...prev, { id, x, y }]);
  }, []);

  const removeRipple = React.useCallback((id) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const handleClick = (event) => {
    createRipple(event);
    onClick?.(event);
  };

  const Component = asChild ? Slot : motion.button;

  return (
    <RippleButtonProvider value={{ ripples, removeRipple, prefersReducedMotion }}>
      <Component
        ref={buttonRef}
        data-slot="ripple-button"
        onClick={handleClick}
        whileHover={prefersReducedMotion ? undefined : { scale: hoverScale }}
        whileTap={prefersReducedMotion ? undefined : { scale: tapScale }}
        transition={transition}
        className={cn(
          'relative overflow-hidden cursor-pointer select-none',
          'disabled:pointer-events-none disabled:opacity-50',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </RippleButtonProvider>
  );
}

function RippleButtonRipples({
  color = 'var(--ripple-button-ripple-color, currentColor)',
  scale = 10,
  transition = DEFAULT_RIPPLE_TRANSITION,
  asChild = false,
  className,
  style,
  ...props
}) {
  const { ripples, removeRipple, prefersReducedMotion } = useRippleButton();
  const Component = asChild ? Slot : motion.span;

  return (
    <>
      {ripples.map((ripple) => (
        <Component
          key={ripple.id}
          data-slot="ripple-button-ripple"
          aria-hidden="true"
          initial={{
            scale: prefersReducedMotion ? 1 : 0,
            opacity: 0.45,
          }}
          animate={{
            scale: prefersReducedMotion ? 1 : scale,
            opacity: 0,
          }}
          transition={transition}
          onAnimationComplete={() => removeRipple(ripple.id)}
          className={cn(
            'pointer-events-none absolute rounded-full size-5',
            className
          )}
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            backgroundColor: color,
            ...style,
          }}
          {...props}
        />
      ))}
    </>
  );
}

export { RippleButton, RippleButtonRipples };
export default RippleButton;
