import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SkipLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  targetId?: string
}

/**
 * A skip navigation link that remains visually hidden until it receives keyboard focus.
 * Must be placed at the very top of the DOM to be the first focusable element.
 */
export const SkipLink = React.forwardRef<HTMLAnchorElement, SkipLinkProps>(
  (
    {
      className,
      targetId = 'main-content',
      children = 'Skip to main content',
      ...props
    },
    ref,
  ) => {
    return (
      <a
        ref={ref}
        href={`#${targetId}`}
        className={cn(
          'skip-link focus-visible:ring-focus-ring focus-visible:ring-2 focus-visible:ring-offset-2',
          className,
        )}
        {...props}
      >
        {children}
      </a>
    )
  },
)
SkipLink.displayName = 'SkipLink'
