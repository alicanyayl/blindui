import { createRootRoute, Outlet } from '@tanstack/react-router'

/**
 * Root route — wraps all pages with the global layout.
 * Skip navigation, header, footer, and focus management
 * will be added in Phase 5 (Application Shell).
 */
export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>
      <main id="main-content">
        <Outlet />
      </main>
    </>
  )
}
