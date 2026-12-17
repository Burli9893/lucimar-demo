import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CAREER_OPENINGS,
  COMPANY_INFO,
  UTILITY_SERVICES,
} from '../data/lucimarData';
import { useReveal } from '../hooks/useReveal';
import { LiveScheduleStatus, WEEKLY_SCHEDULE } from '../utils/schedule';

export type InquiryMode = 'parteneriat' | 'cariere';

interface ContactSectionProps {
  mode: InquiryMode;
  onChangeMode: (mode: InquiryMode) => void;
  selectedId: string;
  onSelectId: (id: string) => void;
  mapsAllowed: boolean;
  onAllowMaps: () => void;
  onOpenPrivacy: () => void;
  scheduleStatus: LiveScheduleStatus;
}

export default function ContactSection({
  mode,
  onChangeMode,
  selectedId,
  onSelectId,
  mapsAllowed,
  onAllowMaps,
  onOpenPrivacy,
  scheduleStatus,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organizationOrRole, setOrganizationOrRole] = useState('');
  const [message, setMessage] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<{
    name: string;
    topic: string;
  } | null>(null);

  useEffect(() => {
    setDemoSubmitted(null);
  }, [selectedId, mode]);

  const options =
    mode === 'parteneriat'
      ? UTILITY_SERVICES.map((s) => ({ id: s.id, label: s.name }))
      : CAREER_OPENINGS.map((c) => ({ id: c.id, label: c.title }));

  const resolvedLabel =
    options.find((o) => o.id === selectedId)?.label ??
    (mode === 'parteneriat'
      ? 'Solicitare parteneriat / ofertă edilitară'
      : 'Candidatură echipă tehnică LUCIMAR');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Te rugăm să completezi numele complet.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Te rugăm să introduci o adresă de e-mail validă.');
      return;
    }
    if (!message.trim() || message.trim().length < 8) {
      setError('Adaugă câteva detalii despre proiect sau candidatură.');
      return;
    }
    if (!gdprAccepted) {
      setError('Bifează acordul GDPR pentru prelucrarea datelor de contact.');
      return;
    }

    setDemoSubmitted({
      name: name.trim(),
      topic: resolvedLabel,
    });
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-canvas py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-border-grid pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Contact, Sediu &amp; Solicitare parteneriat
          </h2>
          <p className="mt-2.5 text-base text-ink-muted">
            Contactează echipa LUCIMAR S.R.L. la sediul din Iași pentru proiecte edilitare,
            licitații, devieri de rețele sau candidaturi tehnice.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Schedule, Office Contact, GDPR Map */}
          <div className="space-y-6 lg:col-span-6">
            {/* Live Office Schedule */}
            <div className="rounded-2xl border border-border-grid bg-sheet p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-grid pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-cobalt" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink-main">
                    Program secretariat &amp; birou
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    scheduleStatus.isOpen
                      ? 'bg-emerald-50 text-open-green'
                      : 'bg-cobalt-soft text-cobalt-deep'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      scheduleStatus.isOpen ? 'bg-open-green' : 'bg-amberline'
                    }`}
                    aria-hidden="true"
                  />
                  {scheduleStatus.statusLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-border-grid text-sm">
                {WEEKLY_SCHEDULE.map((row, idx) => {
                  const isToday = idx === scheduleStatus.todayIndex;
                  return (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-semibold text-ink-main' : 'text-ink-muted'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday ? (
                          <span className="rounded bg-cobalt-soft px-2 py-0.5 text-xs font-semibold text-cobalt-deep">
                            Astăzi
                          </span>
                        ) : null}
                      </dt>
                      <dd className="tabular-data">{row.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Direct Info */}
            <div className="rounded-2xl border border-border-grid bg-sheet p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink-main">
                Informații de contact
              </h3>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink-main">Sediu social &amp; Punct de lucru</dt>
                    <dd className="mt-0.5 text-ink-muted">{COMPANY_INFO.address}</dd>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all font-medium text-ink-main hover:text-cobalt"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </dl>
            </div>

            {/* GDPR Protected Map */}
            <div className="overflow-hidden rounded-2xl border border-border-grid bg-sheet">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-grid bg-rail px-4 py-2.5">
                <span className="text-xs font-semibold text-ink-main">
                  Localizare Google Maps · Bdul Chimiei 85B
                </span>
                <a
                  href={COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt-deep hover:underline"
                >
                  Deschide în Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {mapsAllowed ? (
                <iframe
                  title="Hartă LUCIMAR S.R.L. Iași — Bdul Chimiei 85B"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 bg-midnight p-5 text-white sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      Hartă externă protejată GDPR
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Harta Google Maps ({COMPANY_INFO.shortAddress}) se încarcă exclusiv la
                      acordul tău.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onAllowMaps}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-xl bg-cobalt px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt-hover sm:w-auto"
                  >
                    Încarcă harta
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Dual-mode Demo Form */}
          <div className="lg:col-span-6">
            <div
              id="formular-parteneriat"
              className="scroll-mt-28 rounded-2xl border border-border-grid bg-sheet p-5 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-grid pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-main">
                    Trimite un mesaj direct
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Mod Demo — solicitarea este simulată local, fără expediere către server.
                  </p>
                </div>
                <span className="rounded-full bg-cobalt-soft px-3 py-1 text-xs font-semibold text-cobalt-deep">
                  Mod Demo
                </span>
              </div>

              {/* Dual-Mode Toggle */}
              <div
                role="tablist"
                aria-label="Tip solicitare"
                className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-border-grid bg-canvas p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'parteneriat'}
                  onClick={() => {
                    onChangeMode('parteneriat');
                    onSelectId('');
                  }}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    mode === 'parteneriat'
                      ? 'bg-midnight text-white'
                      : 'text-ink-muted hover:text-ink-main'
                  }`}
                >
                  Parteneriat / Lucrări
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'cariere'}
                  onClick={() => {
                    onChangeMode('cariere');
                    onSelectId('');
                  }}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    mode === 'cariere'
                      ? 'bg-midnight text-white'
                      : 'text-ink-muted hover:text-ink-main'
                  }`}
                >
                  Aplică la Cariere
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="luc-topic" className="block text-sm font-semibold text-ink-main">
                    {mode === 'parteneriat'
                      ? 'Domeniu infrastructură'
                      : 'Post vizat în echipa Lucimar'}
                  </label>
                  <select
                    id="luc-topic"
                    value={selectedId}
                    onChange={(e) => onSelectId(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-sm text-ink-main focus:border-cobalt focus:bg-sheet focus:outline-none"
                  >
                    <option value="">
                      {mode === 'parteneriat'
                        ? 'Alege linia de servicii (opțional)...'
                        : 'Alege specializarea (opțional)...'}
                    </option>
                    {options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="luc-name" className="block text-sm font-semibold text-ink-main">
                      Nume complet
                    </label>
                    <input
                      id="luc-name"
                      type="text"
                      placeholder="Ex. Andrei Popescu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-sm text-ink-main focus:border-cobalt focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="luc-email"
                      className="block text-sm font-semibold text-ink-main"
                    >
                      E-mail
                    </label>
                    <input
                      id="luc-email"
                      type="email"
                      placeholder="nume@companie.ro"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-sm text-ink-main focus:border-cobalt focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="luc-org" className="block text-sm font-semibold text-ink-main">
                    {mode === 'parteneriat'
                      ? 'Instituție / Companie & Localitate (opțional)'
                      : 'Atestări / Experiență relevantă (opțional)'}
                  </label>
                  <input
                    id="luc-org"
                    type="text"
                    placeholder={
                      mode === 'parteneriat'
                        ? 'Ex. Primărie / Dezvoltator · Jud. Iași'
                        : 'Ex. Autorizat ANRE gr. IIA / Operator buldoexcavator'
                    }
                    value={organizationOrRole}
                    onChange={(e) => setOrganizationOrRole(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-sm text-ink-main focus:border-cobalt focus:bg-sheet focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="luc-msg" className="block text-sm font-semibold text-ink-main">
                    Mesaj
                  </label>
                  <textarea
                    id="luc-msg"
                    rows={4}
                    placeholder={
                      mode === 'parteneriat'
                        ? 'Descrie pe scurt obiectivul (extindere 20kV, branșament gaze, rețea apă-canal) și termenul dorit...'
                        : 'Menționează experiența pe șantiere edilitare și disponibilitatea pentru interviu...'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-border-grid bg-canvas px-3.5 py-2.5 text-sm text-ink-main focus:border-cobalt focus:bg-sheet focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-cobalt"
                  />
                  <span>
                    Sunt de acord cu prelucrarea datelor exclusiv în scop de contact conform{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-cobalt-deep underline underline-offset-2"
                    >
                      Politicii GDPR
                    </button>
                    .
                  </span>
                </label>

                {error ? (
                  <p role="alert" className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amberline">
                    {error}
                  </p>
                ) : null}

                {demoSubmitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-950"
                  >
                    <p className="inline-flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-open-green" aria-hidden="true" />
                      Formular validat în Mod Demo
                    </p>
                    <p className="mt-1">
                      Mulțumim, <strong>{demoSubmitted.name}</strong>! Solicitarea pentru{' '}
                      <strong>{demoSubmitted.topic}</strong> a fost simulată cu succes. Pentru
                      contact direct cu LUCIMAR S.R.L., scrie la{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {mode === 'parteneriat'
                      ? 'Trimite solicitarea (Demo)'
                      : 'Trimite candidatura (Demo)'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
