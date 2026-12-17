import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, COMPANY_INFO } from '../data/lucimarData';
import { useReveal } from '../hooks/useReveal';

export default function AboutCredentialsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="despre"
      ref={ref}
      className="border-b border-border-grid bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Team Illustration + Engineering Seal */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-grid bg-midnight shadow-sm">
              <img
                src="./images/echipa.jpg"
                alt="Echipa de ingineri și tehnicieni Lucimar inspectând infrastructura subterană și aeriană"
                width={1408}
                height={768}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-midnight px-5 py-3.5 text-xs text-slate-300">
                <span className="font-semibold text-white">
                  Echipă multidisciplinară Iași · Regiunea Moldovei
                </span>
                <span className="tabular-data">ANRE &amp; SRAC ISO</span>
              </div>
            </div>
          </div>

          {/* Right: Real History + Certifications Ledger */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Cine suntem și standardele după care lucrăm
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {COMPANY_INFO.aboutLead}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {COMPANY_INFO.aboutClosing}
            </p>

            {/* Clean Certifications Ledger */}
            <dl className="mt-7 divide-y divide-border-grid rounded-2xl border border-border-grid bg-canvas">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={cert.id} className="flex items-start gap-3.5 p-4 sm:p-5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cobalt-soft text-cobalt">
                    {idx === 0 ? (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    ) : idx === 1 ? (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <dt className="flex flex-wrap items-center gap-2 font-display text-sm font-bold text-ink-main">
                      <span className="tabular-data">{cert.code}</span>
                      <span className="text-xs font-medium text-ink-muted">· {cert.issuer}</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink-muted">{cert.scope}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
