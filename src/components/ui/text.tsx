import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const textVariants = cva('text-text-primary', {
  variants: {
    variant: {
      default: 'text-body-md',
      large: 'text-body-lg',
      small: 'text-body-sm',
      muted: 'text-body-md text-text-muted',
      secondary: 'text-body-md text-text-secondary',
      label: 'text-label font-medium',
      code: 'font-mono text-body-sm bg-bg-subtle px-1.5 py-0.5 rounded-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface TextProps
  extends
    React.HTMLAttributes<HTMLParagraphElement | HTMLSpanElement>,
    VariantProps<typeof textVariants> {
  as?: 'p' | 'span' | 'div' | 'code' | 'label' | 'h2'
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, variant, as = 'p', children, ...props }, ref) => {
    const Component = as
    return (
      <Component
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        className={cn(textVariants({ variant, className }))}
        {...props}
      >
        {children}
      </Component>
    )
  },
)
Text.displayName = 'Text'

export { Text, textVariants }
