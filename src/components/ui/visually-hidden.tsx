import * as React from 'react'
import { cn } from '@/lib/utils'

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: React.ElementType
}

/**
 * Visually hides content while preserving it for screen readers.
 * Essential for accessibility when visual context isn't enough.
 */
export const VisuallyHidden = React.forwardRef<
  HTMLElement,
  VisuallyHiddenProps
>(({ className, as: Component = 'span', ...props }, ref) => {
  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn('sr-only', className)}
      {...props}
    />
  )
})
VisuallyHidden.displayName = 'VisuallyHidden'
