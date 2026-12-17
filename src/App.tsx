import { useEffect, useState } from 'react';
import AboutCredentialsSection from './components/AboutCredentialsSection';
import CareersSection from './components/CareersSection';
import ContactSection, { InquiryMode } from './components/ContactSection';
import CookieBanner, { CookiePreferences } from './components/CookieBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import LegalModal, { LegalTab } from './components/LegalModal';
import MobileActionBar from './components/MobileActionBar';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServicesSection';
import { CareerOpening, COMPANY_INFO, UtilityService } from './data/lucimarData';
import { useScrollProgress } from './hooks/useReveal';
import { getLiveScheduleStatus } from './utils/schedule';

const COOKIE_STORAGE_KEY = 'lucimar_cookie_consent_v1';

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  maps: false,
  analytics: false,
  savedAt: '',
};

export default function App() {
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('parteneriat');
  const [selectedId, setSelectedId] = useState<string>('');
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(DEFAULT_PREFS);
  const [showBanner, setShowBanner] = useState(false);
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState(() => getLiveScheduleStatus());
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        setCookiePrefs({
          necessary: true,
          maps: Boolean(parsed.maps),
          analytics: Boolean(parsed.analytics),
          savedAt: parsed.savedAt || new Date().toISOString(),
        });
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    const timer = window.setInterval(() => {
      setScheduleStatus(getLiveScheduleStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  function savePreferences(next: CookiePreferences) {
    setCookiePrefs(next);
    setShowBanner(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  }

  function handleAllowMaps() {
    savePreferences({
      ...cookiePrefs,
      necessary: true,
      maps: true,
      savedAt: new Date().toISOString(),
    });
  }

  function handleSelectService(svc: UtilityService) {
    setInquiryMode('parteneriat');
    setSelectedId(svc.id);
  }

  function handleSelectCareer(role: CareerOpening) {
    setInquiryMode('cariere');
    setSelectedId(role.id);
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas pb-16 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cobalt focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Sari la conținutul principal
      </a>

      <Header scheduleStatus={scheduleStatus} scrollProgress={scrollProgress} />

      <main id="main-content">
        <Hero scheduleStatus={scheduleStatus} />
        <ServicesSection
          selectedServiceId={inquiryMode === 'parteneriat' ? selectedId : ''}
          onSelectService={handleSelectService}
        />
        <PortfolioSection />
        <AboutCredentialsSection />
        <CareersSection
          selectedCareerId={inquiryMode === 'cariere' ? selectedId : ''}
          onSelectCareer={handleSelectCareer}
        />
        <ContactSection
          mode={inquiryMode}
          onChangeMode={setInquiryMode}
          selectedId={selectedId}
          onSelectId={setSelectedId}
          mapsAllowed={cookiePrefs.maps}
          onAllowMaps={handleAllowMaps}
          onOpenPrivacy={() => setLegalTab('gdpr')}
          scheduleStatus={scheduleStatus}
        />
      </main>

      <footer className="border-t border-white/10 bg-midnight py-10 text-xs text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#acasa"
              aria-label="Înapoi sus — LUCIMAR S.R.L. Iași"
              className="shrink-0 rounded-xl bg-white px-3 py-1.5 shadow-sm"
            >
              <img
                src="./images/logo.png"
                alt="LUCIMAR S.R.L. Iași"
                width={132}
                height={31}
                className="h-7 w-auto object-contain"
              />
            </a>
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-white">
                {COMPANY_INFO.legalName} · {COMPANY_INFO.city}
              </p>
              <p>
                {COMPANY_INFO.address} ·{' '}
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalTab('gdpr')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('termeni')}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Termeni &amp; Condiții
            </button>
            <button
              type="button"
              onClick={() => setShowCookieSettings(true)}
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Setări cookie-uri
            </button>
            <a
              href="https://anpc.ro/"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              ANPC / SAL
            </a>
          </div>
        </div>
      </footer>

      <MobileActionBar />

      <CookieBanner
        openBanner={showBanner}
        openSettings={showCookieSettings}
        preferences={cookiePrefs}
        onSavePreferences={savePreferences}
        onCloseSettings={() => setShowCookieSettings(false)}
        onOpenSettings={() => setShowCookieSettings(true)}
        onOpenPrivacy={() => setLegalTab('gdpr')}
      />

      <LegalModal tab={legalTab} onChangeTab={setLegalTab} />
    </div>
  );
}
