import { ArrowDownRight, FolderKanban, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { PointerEvent, useState } from 'react';
import { COMPANY_INFO, PORTFOLIO_PROJECTS } from '../data/lucimarData';
import { LiveScheduleStatus } from '../utils/schedule';
import GridTopologyCanvas from './GridTopologyCanvas';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
}

const MARQUEE_CAPABILITIES = [
  'Rețele electrice 0.4kV – 20kV',
  'Posturi de transformare & Devieri trasee',
  'Rețele alimentare cu apă & Canalizare',
  'Distribuție gaze naturale autorizată ANRE',
  'Certificare ISO 9001 & ISO 14001 (SRAC Cert)',
  'Parcuri industriale Miroslava & proiecte Moldova',
  'Iași · Bdul Chimiei 85B, 700361',
];

export default function Hero({ scheduleStatus }: HeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * 14 * 10) / 10,
      y: Math.round(relY * 10 * 10) / 10,
    });
  }

  function handlePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      id="acasa"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-white/10 bg-midnight text-white"
    >
      <GridTopologyCanvas />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-midnight-soft/90 px-3.5 py-1.5 text-xs text-white">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">{scheduleStatus.statusLabel}</span>
            <span className="text-slate-300">· Iași, Bdul Chimiei 85B</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {COMPANY_INFO.headline}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
            {COMPANY_INFO.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#formular-parteneriat"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight sm:w-auto"
            >
              <span>Solicită parteneriat</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#portofoliu"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-midnight-soft px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 sm:w-auto"
            >
              <FolderKanban className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span className="tabular-data">
                Vezi portofoliul ({PORTFOLIO_PROJECTS.length} lucrări)
              </span>
            </a>
          </div>

          {/* Grounded Trust Metrics */}
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:gap-5">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <Zap className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Tensiune medie</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                0.4–20kV
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Certificări</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                ANRE &amp; ISO
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                <span>Experiență</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                Din {COMPANY_INFO.foundedYear}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Architectural Visual Frame */}
        <div className="lg:col-span-6">
          <div
            className="rounded-2xl border border-white/15 bg-midnight-soft/90 p-3.5 shadow-2xl backdrop-blur-sm sm:p-5"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-midnight">
              <img
                src="./images/hero.jpg"
                alt="Secțiune tehnică rețele edilitare Lucimar: linii electrice 20kV, conducte apă, canalizare și gaze naturale"
                width={1408}
                height={768}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-midnight/90 p-3.5">
                <p className="text-sm font-semibold text-white">Expertiză Tehnică ANRE</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Suntem atestați ANRE pentru proiectare și execuție sisteme de gaze naturale și
                  rețele electrice.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-midnight/90 p-3.5">
                <p className="text-sm font-semibold text-white">Calitate Garantată SRAC</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Certificări ISO 9001 și ISO 14001 emise sub egida SRAC Cert România pentru execuție
                  sigură.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous CSS Capability Strip */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-t border-white/10 bg-midnight-soft/80 py-3">
        <div className="marquee-track flex items-center gap-8 text-xs font-medium text-slate-300 sm:text-sm">
          {MARQUEE_CAPABILITIES.map((item) => (
            <span
              key={`l1-${item}`}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
          {MARQUEE_CAPABILITIES.map((item) => (
            <span
              key={`l2-${item}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
