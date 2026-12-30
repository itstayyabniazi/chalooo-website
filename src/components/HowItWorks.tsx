import { CheckCircle2, Eye, PlusCircle, UserPlus } from 'lucide-react'
import { Reveal } from './Reveal'

const STEPS = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Create Your Trip',
    description: 'Create a group, toggle the shared pool on or off, and share one invite link with your friends.',
  },
  {
    step: '02',
    icon: PlusCircle,
    title: 'Add Expenses',
    description: 'Record personal expenses, shared purchases, pool deposits, and kitty spending as they happen.',
  },
  {
    step: '03',
    icon: Eye,
    title: 'Track Everything',
    description: 'See live balances, remaining pool cash, who holds it, and a full edit history in one place.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Settle Up',
    description: 'Get a clear payment plan showing exactly who pays whom, with two-sided confirmation.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border bg-surface/65 py-24 sm:py-32"
    >
      <div className="section-shell">
        <Reveal className="max-w-[640px]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
            How It Works
          </p>
          <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
            From the first deposit to the final settlement.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-6 hidden h-px bg-border lg:block"
          />

          {/* Connecting vertical line on mobile */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[23px] top-6 w-px bg-border lg:hidden"
          />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.step} delay={idx * 0.08}>
                  <div className="relative flex gap-5 lg:flex-col lg:gap-6">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border-strong bg-surface text-forest-800 shadow-[0_6px_16px_-10px_rgba(12,34,27,0.18)]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="tabular text-[12px] font-semibold tracking-[0.08em] text-forest-700">
                        {item.step}
                      </span>
                      <h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
