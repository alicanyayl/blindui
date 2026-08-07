import * as React from 'react'
import { Link } from '@/components/ui/link'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog'
import { useLocation } from '@tanstack/react-router'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/experience', label: 'Experience' },
  { to: '/learn', label: 'Learn' },
  { to: '/practice', label: 'Practice' },
  { to: '/site-check', label: 'Site Check' },
  { to: '/tools', label: 'Tools' },
  { to: '/accessibility/lab', label: 'Accessibility Lab' },
  { to: '/about', label: 'About' },
] as const

export function MobileNav() {
  const [open, setOpen] = React.useState(false)
  const location = useLocation()

  // Close mobile nav when route changes
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false)
  }, [location.pathname])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right top-0 right-0 bottom-0 left-auto h-full translate-x-0 translate-y-0 rounded-none border-y-0 border-r-0 border-l sm:max-w-xs sm:rounded-none">
        <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
        <DialogDescription className="sr-only">
          Main site navigation links.
        </DialogDescription>
        <div className="mt-8 flex flex-col space-y-4">
          {NAV_LINKS.map((link) => (
            <DialogClose asChild key={link.to}>
              <Link
                to={link.to}
                variant="nav"
                className="border-border w-full justify-start border-b py-2 text-lg font-medium"
              >
                {link.label}
              </Link>
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Header() {
  return (
    <header className="border-border bg-bg-primary sticky top-0 z-40 w-full border-b">
      <div className="mx-auto flex h-[3.75rem] w-full max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[5.5rem]">
        <div className="flex items-center gap-6 md:gap-10 h-full">
          <Link
            to="/"
            variant="nav"
            className="font-mono flex items-center space-x-3 text-[0.875rem] font-bold text-text-primary hover:text-text-primary"
          >
            <span
              aria-hidden="true"
              className="bg-signal-amber inline-block h-[22px] w-[22px]"
              style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
            ></span>
            <span>BlindUI</span>
          </Link>
          <nav aria-label="Main" className="hidden h-full md:flex">
            {NAV_LINKS.slice(1, 5).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                variant="nav"
                className="border-border hover:bg-bg-subtle hover:text-text-primary text-text-secondary flex h-full items-center border-l px-5 text-[0.875rem] font-normal transition-colors"
                activeProps={{ className: 'text-signal-amber hover:text-signal-amber' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 h-full">
          <nav aria-label="Secondary" className="hidden h-full md:flex">
            {NAV_LINKS.slice(5).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                variant="nav"
                className="border-border hover:bg-bg-subtle hover:text-text-primary text-text-secondary flex h-full items-center border-l px-5 text-[0.875rem] font-normal transition-colors"
                activeProps={{ className: 'text-text-primary' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
