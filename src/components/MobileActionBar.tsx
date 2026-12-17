import { FileText, FolderKanban, Wrench } from 'lucide-react';

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-grid bg-sheet/95 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 gap-2 pb-2">
        <a
          href="#servicii"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-grid bg-canvas px-2 text-xs font-semibold text-ink-main"
        >
          <Wrench className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
          <span>Servicii</span>
        </a>
        <a
          href="#portofoliu"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-grid bg-canvas px-2 text-xs font-semibold text-ink-main"
        >
          <FolderKanban className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
          <span>Portofoliu</span>
        </a>
        <a
          href="#formular-parteneriat"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-cobalt px-2 text-xs font-semibold text-white"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Parteneriat</span>
        </a>
      </div>
    </div>
  );
}
