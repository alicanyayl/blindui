import * as React from 'react'
import { useRouterState } from '@tanstack/react-router'
import { VisuallyHidden } from '@/components/ui/visually-hidden'

export function RouteAnnouncer() {
  const [announcement, setAnnouncement] = React.useState('')
  const matches = useRouterState({ select: (s) => s.matches })

  React.useEffect(() => {
    // When the route matches change, find the deepest match with a title
    // or fallback to a default announcement.
    const deepestMatch = matches[matches.length - 1]

    // We expect routes to potentially define a title in their staticData
    const staticData = deepestMatch?.staticData as
      { title?: string } | undefined
    const title = staticData?.title || document.title

    if (title) {
      // Add a small delay to ensure the screen reader announces it after the immediate navigation noise
      const timer = setTimeout(() => {
        setAnnouncement(`Navigated to ${title}`)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [matches])

  return (
    <VisuallyHidden aria-live="polite" aria-atomic="true">
      {announcement}
    </VisuallyHidden>
  )
}
