import { X } from 'lucide-react';
import { COMPANY_INFO } from '../data/lucimarData';

export type LegalTab = 'gdpr' | 'termeni' | null;

interface LegalModalProps {
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export default function LegalModal({ tab, onChangeTab }: LegalModalProps) {
  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Informații legale"
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-grid bg-sheet p-5 text-ink-main shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-border-grid pb-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('gdpr')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'gdpr' ? 'bg-midnight text-white' : 'bg-canvas text-ink-muted'
              }`}
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('termeni')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'termeni' ? 'bg-midnight text-white' : 'bg-canvas text-ink-muted'
              }`}
            >
              Termeni &amp; Condiții
            </button>
          </div>

          <button
            type="button"
            onClick={() => onChangeTab(null)}
            aria-label="Închide fereastra"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-grid hover:bg-canvas"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
          {tab === 'gdpr' ? (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Prelucrarea datelor cu caracter personal (GDPR)
              </h3>
              <p>
                Această pagină reprezintă un concept demo de prezentare pentru{' '}
                <strong>{COMPANY_INFO.legalName}</strong> ({COMPANY_INFO.address}). Datele completate
                în formular sunt validate exclusiv local în browser și nu sunt stocate sau
                transmise către terți.
              </p>
              <p>
                Pentru solicitări reale, candidaturi sau exercitarea drepturilor GDPR în versiunea
                finală de producție, adresa de contact oficială este{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-cobalt underline"
                >
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Termeni și condiții de utilizare (Concept Demo)
              </h3>
              <p>
                Toate informațiile despre serviciile ANRE, certificările ISO 9001 / ISO 14001 și
                portofoliul de lucrări sunt preluate din prezentarea publică{' '}
                <strong>lucimar.ro</strong>.
              </p>
              <p>
                Formularul de parteneriat și cel de cariere funcționează în mod demonstrativ. În
                momentul publicării pe domeniul oficial, cererile sunt conectate la adresa de e-mail
                a companiei sau la sistemul de ofertare dorit.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
