import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-[0.9375rem] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-[1.5px] border-transparent font-sans',
  {
    variants: {
      variant: {
        default: 'bg-signal-amber text-bg-primary border-signal-amber hover:brightness-90',
        secondary:
          'bg-transparent text-text-secondary border-border hover:text-text-primary hover:border-text-secondary',
        outline:
          'border-signal-amber text-signal-amber hover:bg-signal-amber/10',
        ghost:
          'hover:bg-bg-subtle hover:text-text-primary text-text-secondary',
        danger: 'bg-signal-danger text-text-primary hover:opacity-90 border-signal-danger',
      },
      size: {
        default: 'h-[3rem] px-7 py-[0.875rem]',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-14 px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    // If asChild is needed, we would use @radix-ui/react-slot.
    // For now, adhering strictly to button semantic.
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
