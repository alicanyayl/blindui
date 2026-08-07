import * as React from 'react'
import { cn } from '@/lib/utils'

export const Container = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-[5.5rem]', className)}
      {...props}
    />
  )
})
Container.displayName = 'Container'

export const Main = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn('flex w-full flex-1 flex-col', className)}
      {...props}
    />
  )
})
Main.displayName = 'Main'

export const Section = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => {
  return (
    <section
      ref={ref}
      className={cn('py-12 md:py-16 lg:py-24', className)}
      {...props}
    />
  )
})
Section.displayName = 'Section'
