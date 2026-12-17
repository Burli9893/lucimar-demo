import { ArrowRight, Check, HardHat } from 'lucide-react';
import { CAREER_OPENINGS, CareerOpening } from '../data/lucimarData';
import { useReveal } from '../hooks/useReveal';

interface CareersSectionProps {
  selectedCareerId: string;
  onSelectCareer: (career: CareerOpening) => void;
}

export default function CareersSection({
  selectedCareerId,
  onSelectCareer,
}: CareersSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="cariere"
      ref={ref}
      className="border-b border-white/10 bg-midnight py-16 text-white sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-midnight-soft px-3.5 py-1.5 text-xs font-medium text-sky-300">
              <HardHat className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recrutare tehnică · Iași &amp; Regiunea Moldovei</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Alătură-te echipei noastre
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Ești inginer, electrician (autorizat ANRE), instalator gaze naturale (autorizat ANRE),
              instalator sau operator de utilaje? La Lucimar oferim un mediu de lucru stabil,
              echipamente moderne de protecție și salarii competitive.
            </p>
          </div>

          <a
            href="#formular-parteneriat"
            onClick={() => onSelectCareer(CAREER_OPENINGS[0])}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-midnight transition-colors hover:bg-slate-100"
          >
            <span>Aplică acum pentru interviu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {CAREER_OPENINGS.map((role) => {
            const selected = selectedCareerId === role.id;
            return (
              <article
                key={role.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors sm:p-6 ${
                  selected
                    ? 'border-sky-400 bg-midnight-soft'
                    : 'border-white/15 bg-midnight-soft/65 hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{role.title}</h3>
                    <span className="tabular-data rounded-md border border-white/15 bg-midnight px-2.5 py-0.5 text-xs text-sky-300">
                      {role.accreditation}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{role.summary}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {role.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-lg border border-white/10 bg-midnight/80 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex justify-end border-t border-white/10 pt-3.5">
                  <a
                    href="#formular-parteneriat"
                    onClick={() => onSelectCareer(role)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-sky-400 text-midnight'
                        : 'border border-white/20 bg-midnight text-white hover:border-sky-400 hover:text-sky-300'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Selectat pentru aplicare</span>
                      </>
                    ) : (
                      <>
                        <span>Aplică pentru post</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
