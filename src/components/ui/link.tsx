import * as React from 'react'
import {
  Link as RouterLink,
  type LinkProps as RouterLinkProps,
} from '@tanstack/react-router'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const linkVariants = cva(
  'inline-flex items-center gap-1 font-medium underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'text-text-primary underline hover:text-accent-primary decoration-border hover:decoration-accent-primary',
        subtle: 'text-text-secondary hover:text-text-primary hover:underline',
        nav: 'text-text-secondary hover:text-text-primary no-underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface LinkProps
  extends RouterLinkProps, VariantProps<typeof linkVariants> {
  className?: string
  children: React.ReactNode
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <RouterLink
        ref={ref}
        className={cn(linkVariants({ variant }), className)}
        {...props}
      >
        {children}
      </RouterLink>
    )
  },
)
Link.displayName = 'Link'
