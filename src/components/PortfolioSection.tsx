import { ChevronDown, ChevronUp, Droplets, MapPin, Search, Zap } from 'lucide-react';
import { useState } from 'react';
import {
  CountyFilter,
  PORTFOLIO_PROJECTS,
  PortfolioFilter,
} from '../data/lucimarData';
import { useReveal } from '../hooks/useReveal';

const CATEGORY_TABS: Array<{ id: PortfolioFilter; label: string }> = [
  { id: 'toate', label: `Toate (${PORTFOLIO_PROJECTS.length})` },
  {
    id: 'electric',
    label: `Rețele Electrice (${PORTFOLIO_PROJECTS.filter((p) => p.category === 'electric').length})`,
  },
  {
    id: 'apa-canal',
    label: `Apă & Canal (${PORTFOLIO_PROJECTS.filter((p) => p.category === 'apa-canal').length})`,
  },
];

const COUNTY_TABS: CountyFilter[] = ['Toate', 'Iași', 'Vaslui', 'Bacău'];

export default function PortfolioSection() {
  const [catFilter, setCatFilter] = useState<PortfolioFilter>('toate');
  const [countyFilter, setCountyFilter] = useState<CountyFilter>('Toate');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const q = query.trim().toLowerCase();
  const filtered = PORTFOLIO_PROJECTS.filter((p) => {
    if (catFilter !== 'toate' && p.category !== catFilter) return false;
    if (countyFilter !== 'Toate' && p.county !== countyFilter) return false;
    if (
      q &&
      !p.title.toLowerCase().includes(q) &&
      !p.location.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const limit = 10;
  const shown = expanded || q.length > 0 ? filtered : filtered.slice(0, limit);

  return (
    <section
      id="portofoliu"
      ref={ref}
      className="border-b border-border-grid bg-canvas py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-border-grid pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Portofoliu proiecte executate în Moldova
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Lucrări reale din rețele electrice 0.4–20kV, alimentare cu apă și canalizare pentru
              parcuri industriale și comunități din Iași, Vaslui și Bacău.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează proiectele după categorie"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {CATEGORY_TABS.map((t) => {
              const active = catFilter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCatFilter(t.id);
                    setExpanded(false);
                  }}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-midnight text-white'
                      : 'border border-border-grid bg-sheet text-ink-muted hover:border-ink-main hover:text-ink-main'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary filter bar: Search + County pills */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută localitate sau proiect (ex. Miroslava, 20kV)..."
              aria-label="Caută proiect sau localitate"
              className="min-h-[44px] w-full rounded-xl border border-border-grid bg-sheet pl-10 pr-4 text-sm text-ink-main placeholder:text-ink-muted focus:border-cobalt focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filtrează după județ"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          >
            {COUNTY_TABS.map((county) => {
              const active = countyFilter === county;
              return (
                <button
                  key={county}
                  type="button"
                  onClick={() => setCountyFilter(county)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cobalt text-white'
                      : 'border border-border-grid bg-sheet text-ink-muted hover:text-ink-main'
                  }`}
                >
                  {county === 'Toate' ? 'Toate județele' : county}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Table / Mobile Cards */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-border-grid bg-sheet shadow-sm">
          {shown.length === 0 ? (
            <div className="p-8 text-center text-sm text-ink-muted">
              Niciun proiect nu corespunde filtrului curent. Resetează căutarea pentru a vedea toate
              cele {PORTFOLIO_PROJECTS.length} lucrări.
            </div>
          ) : (
            <ul className="divide-y divide-border-grid">
              {shown.map((project) => (
                <li
                  key={project.id}
                  className="flex flex-col gap-2 px-4 py-4 transition-colors hover:bg-canvas/80 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="tabular-data mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-grid bg-canvas text-xs font-semibold text-ink-muted sm:mt-0">
                      {project.index}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-ink-main sm:text-base">
                        {project.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                          {project.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-border-grid bg-canvas px-3 py-1 text-xs font-medium text-ink-main">
                    {project.category === 'electric' ? (
                      <>
                        <Zap className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                        <span>Rețele Electrice</span>
                      </>
                    ) : (
                      <>
                        <Droplets className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                        <span>Apă &amp; Canalizare</span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Expand / Collapse toggle */}
        {q.length === 0 && filtered.length > limit ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-grid bg-sheet px-5 py-2.5 text-xs font-semibold text-ink-main transition-colors hover:border-cobalt hover:text-cobalt sm:text-sm"
            >
              {expanded ? (
                <>
                  <span>Restrânge lista</span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Afișează toate cele {filtered.length} proiecte</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
