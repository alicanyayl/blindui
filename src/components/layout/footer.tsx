import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="border-border bg-bg-primary mt-auto w-full border-t py-8">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-[5.5rem] flex flex-col md:flex-row justify-between items-center gap-4 text-[#888] font-mono text-[0.75rem]">
        <span>&copy; {new Date().getFullYear()} BlindUI — Açık Kaynak</span>
        <div className="flex gap-4">
          <Link to="/about" className="hover:text-text-primary transition-colors">
            Hakkında
          </Link>
          <a
            href="https://github.com/blindui/blindui"
            target="_blank"
            rel="noreferrer"
            className="hover:text-text-primary transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
