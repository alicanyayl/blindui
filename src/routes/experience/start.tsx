import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/experience/start')({
  beforeLoad: () => {
    throw redirect({ to: '/experience' })
  },
  component: () => null,
})
