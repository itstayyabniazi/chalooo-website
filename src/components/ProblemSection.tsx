import { ArrowLeftRight, Fuel, HandCoins, Wallet, WifiOff } from 'lucide-react'
import { Reveal } from './Reveal'

const PROBLEMS = [
  {
    number: '01',
    icon: Fuel,
    question: 'Who paid for petrol?',
    detail: 'Scattered receipts across WhatsApp chats make it impossible to recall who covered fuel, tolls, and dinner.',
  },
  {
    number: '02',
    icon: Wallet,
    question: 'How much money is left in the kitty?',
    detail: 'When everyone chips into a shared cash pool, spending from it turns into guesswork within two days.',
  },
  {
    number: '03',
    icon: ArrowLeftRight,
    question: 'Who owes whom?',
    detail: 'People pay both personally and from the pool, leaving a spreadsheet puzzle at the end of every trip.',
  },
  {
    number: '04',
    icon: HandCoins,
    question: 'Who is holding the remaining cash?',
    detail: 'Cash passes from one friend to another on the road. Halfway through, nobody remembers who has the envelope.',
  },
  {
    number: '05',
    icon: WifiOff,
    question: 'What happens when there is no internet?',
    detail: 'Mountain roads and valleys drop signal right when expenses happen, so entries get forgotten until later.',
  },
]

export function ProblemSection() {
  return (
    <section id="why-chalooo" className="py-24 sm:py-32">
      <div className="section-shell">
        <Reveal className="max-w-[660px]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
            The Problem
          </p>
          <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
            Group trips are fun. Splitting expenses isn’t.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-ink-muted">
            Standard split apps treat shared money as a workaround. On a real road trip, cash moves
            in two directions at once — and usually without cell reception.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal key={item.number} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_14px_30px_-16px_rgba(12,34,27,0.12)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-forest-800 transition-colors group-hover:bg-mint-100">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      </span>
                      <span className="tabular text-[12px] font-medium text-ink-subtle">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.02em] text-ink">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-muted">{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}

          {/* Closing statement card occupying 6th grid cell for balanced composition */}
          <Reveal delay={0.3}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-forest-800 p-6 text-white">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-mint-200/80">
                Built for clarity
              </p>
              <p className="mt-8 font-display-serif text-[28px] leading-[1.2] tracking-[-0.01em] text-white sm:text-[31px]">
                Chalooo takes care of the math, so you can focus on the memories.
              </p>
              <a
                href="#how-it-works"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-mint-accent hover:underline"
              >
                See how it works →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
