import * as React from 'react'
import { Header } from './header'
import { Footer } from './footer'
import { SkipLink } from '@/components/ui/skip-link'

interface BaseLayoutProps {
  children: React.ReactNode
}

export function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <SkipLink targetId="main-content" />
      <Header />
      {/* We don't wrap children in <Main> here so that individual pages can control their own layout boundaries if needed,
          but generally pages will use <Main id="main-content"> internally. */}
      {children}
      <Footer />
    </div>
  )
}
