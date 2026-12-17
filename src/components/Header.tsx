import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { LiveScheduleStatus } from '../utils/schedule';

interface HeaderProps {
  scheduleStatus: LiveScheduleStatus;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#servicii', label: 'Servicii', mobileLabel: 'Servicii & Execuție' },
  { href: '#portofoliu', label: 'Portofoliu', mobileLabel: 'Portofoliu (29 lucrări)' },
  { href: '#despre', label: 'Despre', mobileLabel: 'Despre noi & Certificări' },
  { href: '#cariere', label: 'Cariere', mobileLabel: 'Cariere & Echipă' },
  { href: '#contact', label: 'Contact', mobileLabel: 'Contact & Hartă' },
];

export default function Header({ scheduleStatus, scrollProgress }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-grid bg-sheet/95 backdrop-blur-md">
      {/* Transparent Demo Banner */}
      <div className="border-b border-white/10 bg-midnight px-3 py-1.5 text-center text-xs leading-snug text-slate-200 sm:px-4">
        Concept demo redesenat pentru <span className="font-semibold text-white">lucimar.ro</span> ·
        Prezentare lucrări edilitare Iași
      </div>

      <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#acasa"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
        >
          <img
            src="./images/logo.png"
            alt="LUCIMAR S.R.L. Iași"
            width={160}
            height={38}
            className="h-8 w-auto object-contain sm:h-9"
          />
        </a>

        <nav aria-label="Meniu principal" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-ink-muted transition-colors hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 flex-nowrap items-center gap-2">
          <div className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-full border border-border-grid bg-canvas px-3 py-1.5 text-xs font-medium text-ink-main xl:inline-flex">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-amberline'
              }`}
              aria-hidden="true"
            />
            <span>{scheduleStatus.statusLabel}</span>
          </div>

          <a
            href="#formular-parteneriat"
            className="inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center justify-center rounded-lg bg-cobalt px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
          >
            Solicită parteneriat
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-grid text-ink-main transition-colors hover:bg-canvas lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-rail" aria-hidden="true">
        <div
          className="h-full bg-cobalt transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Meniu mobil"
          className="border-t border-border-grid bg-sheet px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-border-grid">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink-main transition-colors hover:text-cobalt"
              >
                <span>{link.mobileLabel}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-xs text-ink-muted">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-amberline'
              }`}
              aria-hidden="true"
            />
            <span>
              {scheduleStatus.statusLabel} · {scheduleStatus.detailLabel}
            </span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
