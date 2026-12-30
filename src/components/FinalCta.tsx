import { ArrowRight } from 'lucide-react'
import { LINKS } from '../data/content'
import { GitHubIcon } from './Logo'
import { Reveal } from './Reveal'

export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <div className="dark-section dark-atmosphere relative overflow-hidden rounded-[32px] border border-white/10 px-6 py-20 text-center text-white shadow-[0_32px_70px_-30px_rgba(9,23,18,0.45)] sm:px-12 sm:py-24">
            <div className="relative mx-auto max-w-[650px]">
              <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.04em] text-white sm:text-[52px]">
                Your next adventure deserves{' '}
                <span className="font-display-serif italic font-normal text-mint-accent">
                  less accounting.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-[1.6] text-mint-100/80">
                Bring your friends together. Let Chalooo handle the numbers.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={LINKS.app}
                  target="_blank"
                  rel="noreferrer"
                  id="final-cta-primary"
                  className="pressable inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-mint-accent px-7 text-[15px] font-semibold text-forest-950 hover:bg-mint-300 sm:w-auto"
                >
                  Start Your Trip
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  id="final-cta-github"
                  className="pressable inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 text-[15px] font-medium text-white hover:bg-white/[0.12] sm:w-auto"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Explore on GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
