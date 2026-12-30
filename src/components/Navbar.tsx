import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LINKS, NAV_ITEMS } from '../data/content'
import { GitHubIcon, Logo } from './Logo'
import { EASE_CHALOOO } from '../lib/motion'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border/80 bg-canvas/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(12,34,27,0.04)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="section-shell flex h-[70px] items-center justify-between gap-4"
        >
          <a href="#top" className="rounded-lg focus-visible:outline-offset-4" aria-label="Chalooo home">
            <Logo size={32} />
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink-muted transition-colors hover:bg-forest-900/[0.04] hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Chalooo on GitHub"
              className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/70 text-ink-muted hover:border-border-strong hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={LINKS.app}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink-muted transition-colors hover:text-ink"
            >
              Sign In
            </a>
            <a
              href={LINKS.app}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex h-10 items-center gap-1.5 rounded-full bg-forest-800 px-4.5 text-[14px] font-medium text-white shadow-[0_6px_16px_-8px_rgba(15,61,46,0.6)] hover:bg-forest-700"
            >
              Start Your Trip
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          </div>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/80 text-ink md:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-forest-950/25 backdrop-blur-xs md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_CHALOOO }}
              className="fixed inset-x-3 top-[78px] z-50 rounded-3xl border border-border bg-surface p-5 shadow-[0_24px_60px_-20px_rgba(9,23,18,0.28)] md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3.5 py-3 text-[15px] font-medium text-ink hover:bg-surface-muted"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="my-4 h-px bg-border" />
              <div className="flex flex-col gap-2.5">
                <a
                  href={LINKS.app}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="pressable inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest-800 px-5 text-[15px] font-medium text-white hover:bg-forest-700"
                >
                  Start Your Trip
                  <ArrowRight className="h-4 w-4" />
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={LINKS.app}
                    target="_blank"
                    rel="noreferrer"
                    className="pressable inline-flex h-11 items-center justify-center rounded-full border border-border text-[14px] font-medium text-ink hover:bg-surface-muted"
                  >
                    Sign In
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="pressable inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border text-[14px] font-medium text-ink hover:bg-surface-muted"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
