'use client';

import * as React from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const DRAW_IN_TRANSITION = { duration: 0.3, delay: 0.2, ease: [0, 0, 0.58, 1] };
const DRAW_OUT_TRANSITION = { duration: 0.3, ease: [0, 0, 0.58, 1] };
const POP_IN_TRANSITION = { type: 'spring', stiffness: 500, damping: 24, delay: 0.2 };
const POP_OUT_TRANSITION = { duration: 0.15, ease: [0.23, 1, 0.32, 1] };

function AnimatedCheckIcon({
  isSelected,
  animation = 'draw',
  transition,
  exitTransition,
  className,
}) {
  const prefersReducedMotion = useReducedMotion();
  const isPop = animation === 'pop';

  const enterTrans =
    transition ?? (isPop ? POP_IN_TRANSITION : DRAW_IN_TRANSITION);
  const leaveTrans =
    exitTransition ?? (isPop ? POP_OUT_TRANSITION : DRAW_OUT_TRANSITION);

  return (
    <AnimatePresence initial={false}>
      {isSelected && (
        <motion.svg
          key="check"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cn('size-3 pointer-events-none', className)}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : isPop
                ? { scale: 0.5, opacity: 0, filter: 'blur(2px)' }
                : { opacity: 0 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1, transition: { duration: 0.2 } }
              : isPop
                ? { scale: 1, opacity: 1, filter: 'blur(0px)', transition: enterTrans }
                : { opacity: 1, transition: enterTrans }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : isPop
                ? { scale: 0.5, opacity: 0, filter: 'blur(2px)', transition: leaveTrans }
                : { opacity: 0, transition: leaveTrans }
          }
        >
          <motion.path
            d="M4.5 12.75l5 5 10-10"
            initial={
              prefersReducedMotion || isPop
                ? { pathLength: 1 }
                : { pathLength: 0 }
            }
            animate={{
              pathLength: 1,
              transition: prefersReducedMotion ? { duration: 0 } : enterTrans,
            }}
            exit={
              prefersReducedMotion || isPop
                ? { pathLength: 1 }
                : { pathLength: 0, transition: leaveTrans }
            }
          />
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

const Checkbox = React.forwardRef(function Checkbox(
  {
    checked,
    defaultChecked,
    onCheckedChange,
    isSelected,
    defaultSelected,
    onChange,
    disabled,
    isDisabled,
    animation = 'draw',
    transition,
    exitTransition,
    className,
    children,
    ...props
  },
  ref
) {
  const controlledValue = checked !== undefined ? checked : isSelected;
  const initialDefault =
    defaultChecked !== undefined ? defaultChecked : defaultSelected;
  const isCtrl = controlledValue !== undefined;

  const [internalChecked, setInternalChecked] = React.useState(
    Boolean(initialDefault)
  );
  const currentChecked = isCtrl ? Boolean(controlledValue) : internalChecked;
  const finalDisabled = disabled ?? isDisabled ?? false;

  const handleCheckedChange = (next, eventDetails) => {
    if (!isCtrl) setInternalChecked(next);
    onCheckedChange?.(next, eventDetails);
    onChange?.(next);
  };

  return (
    <BaseCheckbox.Root
      ref={ref}
      checked={currentChecked}
      onCheckedChange={handleCheckedChange}
      disabled={finalDisabled}
      data-slot="checkbox"
      data-animation={animation}
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 outline-none',
        className
      )}
      {...props}
    >
      {typeof children === 'function'
        ? children({ isSelected: currentChecked })
        : children}
    </BaseCheckbox.Root>
  );
});

const CheckboxIndicator = React.forwardRef(function CheckboxIndicator(
  { className, children, ...props },
  ref
) {
  return (
    <BaseCheckbox.Indicator
      ref={ref}
      keepMounted
      data-slot="checkbox-indicator"
      className={cn('relative z-10 flex items-center justify-center', className)}
      {...props}
    >
      {children}
    </BaseCheckbox.Indicator>
  );
});

export { Checkbox, CheckboxIndicator, AnimatedCheckIcon };
export default Checkbox;
