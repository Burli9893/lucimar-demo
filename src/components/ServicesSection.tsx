import { ArrowRight, Check, Droplets, Flame, Info, Zap } from 'lucide-react';
import { UTILITY_SERVICES, UtilityService } from '../data/lucimarData';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (svc: UtilityService) => void;
}

const DELIVERY_STEPS = [
  {
    step: '1',
    title: 'Proiectare & Avize ANRE',
    detail: 'Analiză traseu, documentație tehnică autorizată și avizare completă.',
  },
  {
    step: '2',
    title: 'Execuție & Utilaje Proprii',
    detail: 'Lucrări edilitare de rețele electrice 20kV, apă, canalizare și gaze naturale.',
  },
  {
    step: '3',
    title: 'Recepție & Certificare ISO',
    detail: 'Testare, punere în funcțiune și predare conform ISO 9001 & ISO 14001.',
  },
];

function ServiceIcon({ id }: { id: string }) {
  if (id === 'retele-electrice') {
    return <Zap className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />;
  }
  if (id === 'apa-canalizare') {
    return <Droplets className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />;
  }
  return <Flame className="h-4 w-4 shrink-0 text-amberline" aria-hidden="true" />;
}

export default function ServicesSection({
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="servicii"
      ref={ref}
      className="border-b border-border-grid bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Ce oferim în infrastructura edilitară
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
            Trei linii integrate de execuție și proiectare pentru autorități publice, parcuri
            industriale și dezvoltatori din regiunea Moldovei.
          </p>
        </div>

        {/* 3-Step Execution Flow */}
        <ol
          aria-label="Etapele de realizare a proiectelor edilitare"
          className="mt-8 grid divide-y divide-border-grid overflow-hidden rounded-2xl border border-border-grid bg-canvas md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {DELIVERY_STEPS.map((item) => (
            <li key={item.step} className="flex items-start gap-3.5 p-4 sm:p-5">
              <span className="tabular-data inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-midnight text-xs font-bold text-white">
                {item.step}
              </span>
              <div>
                <p className="font-display text-sm font-bold text-ink-main">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* 3 Editorial Service Pillars */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {UTILITY_SERVICES.map((svc) => {
            const selected = selectedServiceId === svc.id;
            return (
              <article
                key={svc.id}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border transition-colors ${
                  selected
                    ? 'border-cobalt bg-cobalt-soft/40'
                    : 'border-border-grid bg-canvas/70 hover:border-ink-muted/50 hover:bg-sheet'
                }`}
              >
                <div>
                  <div className="overflow-hidden border-b border-border-grid bg-midnight">
                    <img
                      src={svc.image}
                      alt={svc.imageAlt}
                      width={960}
                      height={540}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                      <ServiceIcon id={svc.id} />
                      <span className="tabular-data text-xs font-medium text-ink-muted">
                        {svc.voltageOrSpec}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-ink-main">
                      {svc.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{svc.summary}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-border-grid/80 pt-3.5 text-xs text-ink-main">
                      {svc.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <a
                    href="#formular-parteneriat"
                    onClick={() => onSelectService(svc)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-midnight text-white'
                        : 'border border-border-grid bg-sheet text-cobalt-deep hover:border-cobalt hover:bg-cobalt hover:text-white'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Selectat pentru parteneriat</span>
                      </>
                    ) : (
                      <>
                        <span>Solicită ofertă tehnică</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clarity banner */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border-grid bg-rail px-5 py-4 text-xs leading-relaxed text-ink-muted sm:items-center sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cobalt sm:mt-0" aria-hidden="true" />
          <span>
            Pentru licitații publice, devieri de rețele industriale sau extinderi edilitare, trimite
            cerințele tehnice în formularul de parteneriat — echipa noastră răspunde din sediul Iași.
          </span>
        </div>
      </div>
    </section>
  );
}
