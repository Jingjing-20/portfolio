import { cva } from 'class-variance-authority';
import {
  RippleButton as RippleButtonPrimitive,
  RippleButtonRipples,
} from '@animate-ui/react/primitives/buttons/ripple';
import { cn } from '@/lib/utils';

const rippleButtonVariants = cva(
  [
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        default:
          'bg-base-content text-base-100 border border-base-content/20 hover:bg-base-content/90 hover:shadow-xs [--ripple-button-ripple-color:var(--color-base-100)]',
        outline:
          'bg-textured text-base-content border border-gray-300 dark:border-white/20 hover:border-base-content/60 dark:hover:border-white/60 hover:bg-base-content/5 hover:shadow-xs [--ripple-button-ripple-color:var(--color-base-content)]',
        badge:
          'bg-base-content/7 text-base-content border border-transparent hover:border-base-content/30 hover:bg-base-content/20 [--ripple-button-ripple-color:var(--color-base-content)]',
        ghost:
          'bg-transparent text-base-content/60 hover:text-base-content hover:bg-base-content/10 [--ripple-button-ripple-color:var(--color-base-content)]',
      },
      size: {
        default: 'rounded-md px-3.5 py-2 text-xs md:text-sm gap-2',
        sm: 'rounded-sm px-2.5 py-1.5 text-[10px] md:text-xs gap-1.5',
        xs: 'rounded px-2 py-0.5 text-[8px] md:text-[9px] gap-1',
        badge: 'rounded px-1.5 py-0.5 text-[10px] md:text-xs gap-1',
        icon: 'rounded-md p-2',
        'icon-sm': 'rounded-md p-1.5',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'default',
    },
  }
);

function RippleButton({
  className,
  variant = 'outline',
  size = 'default',
  rippleColor,
  rippleScale = 10,
  children,
  ...props
}) {
  return (
    <RippleButtonPrimitive
      className={cn(rippleButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      <RippleButtonRipples color={rippleColor} scale={rippleScale} />
    </RippleButtonPrimitive>
  );
}

export { RippleButton, RippleButtonPrimitive, RippleButtonRipples, rippleButtonVariants };
export default RippleButton;
