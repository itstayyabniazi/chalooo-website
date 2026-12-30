import { ExternalLink, Heart } from 'lucide-react'
import { LINKS, NAV_ITEMS } from '../data/content'
import { GitHubIcon, Logo } from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface pt-16 pb-12">
      <div className="section-shell">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Chalooo home" className="inline-flex">
              <Logo size={34} />
            </a>
            <p className="mt-4 max-w-[340px] text-[14.5px] leading-[1.6] text-ink-muted">
              Group trips. Shared expenses. Zero confusion. Built with a real shared pool, fair
              paisa-level splits, and offline-first sync.
            </p>
          </div>

          {/* Product navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-forest-800"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#showcase"
                  className="text-ink-muted transition-colors hover:text-forest-800"
                >
                  Screenshots
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="lg:col-span-4">
            <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              <li>
                <a
                  href={LINKS.app}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-forest-800"
                >
                  Live Web App <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-forest-800"
                >
                  <GitHubIcon className="h-3.5 w-3.5" /> GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={LINKS.readme}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-forest-800"
                >
                  Documentation <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.privacy}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-forest-800"
                >
                  Privacy Policy <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-[13.5px] text-ink-subtle sm:flex-row">
          <p>© {CURRENT_YEAR} Chalooo. Created by Tayyab Niazi.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with{' '}
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-label="love" />{' '}
            for road trips.
          </p>
        </div>
      </div>
    </footer>
  )
}
