import { ADVENTURES } from '../data/content'
import { Reveal } from './Reveal'

export function AdventureGrid() {
  return (
    <section className="py-24 sm:py-32">
      <div className="section-shell">
        <Reveal className="max-w-[640px]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
            Use Cases
          </p>
          <h2 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-ink sm:text-[46px]">
            Designed for every adventure.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-ink-muted">
            From five-day northern road trips with a shared kitty to casual Friday coffee runs.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {ADVENTURES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <article className="group overflow-hidden rounded-[24px] border border-border bg-surface transition-all duration-300 hover:border-border-strong hover:shadow-[0_22px_48px_-24px_rgba(12,34,27,0.18)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest-950/35 to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-surface/92 px-3 py-1 text-[12px] font-medium text-forest-900 backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
