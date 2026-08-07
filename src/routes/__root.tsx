import { createRootRoute, Outlet } from '@tanstack/react-router'
import { BaseLayout } from '@/components/layout/base-layout'
import { RouteAnnouncer } from '@/components/a11y/route-announcer'
import { NotFound } from '@/components/layout/not-found'
import { ErrorBoundary } from '@/components/layout/error-boundary'
import { CommandPalette } from '@/components/ui/command-palette'

export const Route = createRootRoute({
  component: () => (
    <BaseLayout>
      <CommandPalette />
      <RouteAnnouncer />
      <Outlet />
    </BaseLayout>
  ),
  notFoundComponent: NotFound,
  errorComponent: ({ error, reset }) => (
    <ErrorBoundary error={error as Error} reset={reset} />
  ),
})
