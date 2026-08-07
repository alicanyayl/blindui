import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const headingVariants = cva(
  'font-heading font-semibold text-text-primary tracking-tight',
  {
    variants: {
      level: {
        display:
          'font-display font-bold text-display-md md:text-display-lg lg:text-display-xl leading-tight',
        h1: 'text-heading-lg md:text-display-md leading-tight',
        h2: 'text-heading-md md:text-heading-lg leading-snug',
        h3: 'text-body-lg md:text-heading-md leading-snug',
        h4: 'text-body-md md:text-body-lg',
        h5: 'text-body-md',
        h6: 'text-body-sm uppercase tracking-wider text-text-secondary',
      },
    },
    defaultVariants: {
      level: 'h2',
    },
  },
)

export interface HeadingProps
  extends
    React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level, as, children, ...props }, ref) => {
    const Component = as || (level === 'display' ? 'h1' : level || 'h2')
    return (
      <Component
        ref={ref}
        className={cn(headingVariants({ level, className }))}
        {...props}
      >
        {children}
      </Component>
    )
  },
)
Heading.displayName = 'Heading'

export { Heading, headingVariants }
