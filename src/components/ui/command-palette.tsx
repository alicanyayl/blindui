import { useState, useEffect, useRef } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Search, X } from 'lucide-react'
import { getAllLabs } from '@/content/labs'
import { SHORTCUTS } from '@/content/shortcuts'

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClose = () => {
    setIsOpen(false)
    setQuery('')
  }

  // Toggle with CMD+K or CTRL+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => {
          if (open) setQuery('')
          return !open
        })
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  // Trap focus when open
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  if (!isOpen) return null

  // Very basic mock search implementation
  const searchResults = () => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    const results: Array<{ id: string, title: string, section: string, to: string, params?: Record<string, string> }> = []

    // Search Labs
    const labs = getAllLabs()
    labs.forEach(lab => {
      if (lab.title.toLowerCase().includes(q) || lab.summary.toLowerCase().includes(q)) {
        results.push({ id: lab.id, title: lab.title, section: 'Laboratuvar', to: '/accessibility/lab/$labId', params: { labId: lab.id } })
      }
    })

    // Search Shortcuts
    SHORTCUTS.forEach(s => {
      if (s.description.toLowerCase().includes(q) || s.command.toLowerCase().includes(q)) {
        results.push({ id: s.id, title: `${s.command} - ${s.description}`, section: 'Kısayollar', to: '/tools' })
      }
    })

    return results.slice(0, 5)
  }

  const results = searchResults()

  const handleSelect = (to: string, params?: Record<string, string>) => {
    handleClose()
    navigate({ to: to as never, params } as never) 
  }

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[20vh] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Küresel Arama"
    >
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={() => setIsOpen(false)} aria-hidden="true" />
      
      <div className="relative w-full max-w-xl bg-bg-primary border border-border rounded-sm shadow-2xl flex flex-col">
        <div className="flex items-center px-4 border-b border-border">
          <Search className="h-5 w-5 text-text-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 px-4 py-4 bg-transparent border-none focus:outline-none text-text-primary placeholder:text-text-muted"
            placeholder="Rehber, araç veya kısayol ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-expanded={results.length > 0}
            aria-controls="search-results"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-mono text-text-muted bg-bg-surface rounded-sm border border-border">
            ESC
          </kbd>
          <button 
            onClick={() => setIsOpen(false)}
            className="sm:hidden ml-4 p-2 text-text-muted hover:text-text-primary"
            aria-label="Aramayı Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {query.trim() && (
          <div id="search-results" className="max-h-[60vh] overflow-y-auto p-2" role="listbox">
            {results.length === 0 ? (
              <div className="py-8 text-center text-text-secondary text-sm">
                "{query}" için sonuç bulunamadı.
              </div>
            ) : (
              results.map((res, idx) => (
                <button
                  key={`${res.id}-${idx}`}
                  role="option"
                  className="w-full text-left px-4 py-3 rounded-sm hover:bg-accent-primary/10 focus:bg-accent-primary/10 focus:outline-none flex flex-col gap-1 group"
                  onClick={() => handleSelect(res.to, res.params)}
                >
                  <span className="text-xs font-medium text-text-muted group-hover:text-accent-primary transition-colors">
                    {res.section}
                  </span>
                  <span className="text-text-primary group-hover:text-white transition-colors">
                    {res.title}
                  </span>
                </button>
              ))
            )}
          </div>
        )}
        
        {!query.trim() && (
          <div className="p-4 text-center text-sm text-text-muted border-t border-border">
            Hızlı gezinme için <kbd className="px-1 py-0.5 bg-bg-surface border border-border rounded text-xs">TAB</kbd> ve ok tuşlarını kullanabilirsiniz.
          </div>
        )}
      </div>
    </div>
  )
}
