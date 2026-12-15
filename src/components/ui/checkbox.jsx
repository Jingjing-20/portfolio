import {
  Checkbox as CheckboxPrimitive,
  CheckboxIndicator,
  AnimatedCheckIcon,
} from '@animate-ui/react/primitives/base-ui/checkbox';
import { cn } from '@/lib/utils';

function Checkbox({
  className,
  boxClassName,
  animation = 'draw',
  transition,
  exitTransition,
  children,
  ...props
}) {
  return (
    <CheckboxPrimitive
      animation={animation}
      transition={transition}
      exitTransition={exitTransition}
      className={cn(
        'group/checkbox inline-flex items-start gap-2.5 cursor-pointer select-none',
        'data-disabled:cursor-not-allowed data-disabled:opacity-75',
        className
      )}
      {...props}
    >
      {({ isSelected }) => (
        <>
          <span
            className={cn(
              'relative mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-[4px]',
              'border border-gray-400 dark:border-white/30 bg-theme text-base-100',
              'transition-colors duration-200',
              'group-focus-visible/checkbox:ring-2 group-focus-visible/checkbox:ring-ring/50',
              'before:content-[""] before:absolute before:-inset-px before:rounded-[inherit] before:bg-base-content',
              'before:scale-70 before:opacity-0 before:[transition:scale_300ms_ease,opacity_120ms_ease-out]',
              'motion-reduce:before:transition-opacity',
              isSelected && 'border-base-content before:scale-100 before:opacity-100',
              boxClassName
            )}
          >
            <CheckboxIndicator>
              <AnimatedCheckIcon
                isSelected={isSelected}
                animation={animation}
                transition={transition}
                exitTransition={exitTransition}
              />
            </CheckboxIndicator>
          </span>
          {typeof children === 'function' ? children({ isSelected }) : children}
        </>
      )}
    </CheckboxPrimitive>
  );
}

export { Checkbox };
export default Checkbox;
