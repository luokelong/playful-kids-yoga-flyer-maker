import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  KidsYogaFlyerCanvas,
  THEME_OPTIONS,
  YOGA_POSE_OPTIONS,
} from './components/KidsYogaFlyerCanvas';
import type {
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
  YogaPoseId,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface YogaFlyerFormState extends Record<string, unknown> {
  eyebrow: string;
  headline: string;
  description: string;
  stackedTitle: string;
  ageLabel: string;
  scheduleText: string;
  locationText: string;
  ctaLabel: string;
  contactHandle: string;
  poseId: YogaPoseId;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'playful-kids-yoga-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: YogaFlyerFormState = {
  eyebrow: 'FRESH STARTS FOR THE',
  headline: 'NEW YEAR',
  description:
    'Inspire your children to develop calmness, focus, and physical fitness through our New Year Special Yoga Classes tailored specifically for kids!',
  stackedTitle: 'YOGA\nFOR\nKIDS',
  ageLabel: '6+ Age',
  scheduleText: 'Saturdays · 10:00 – 11:00 AM',
  locationText: 'Sunnybrook Community Studio',
  ctaLabel: 'JOIN NOW',
  contactHandle: '@sunshinekidsyoga',
  poseId: 'balancing',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_POSE_IDS = new Set<YogaPoseId>(YOGA_POSE_OPTIONS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: YogaFlyerFormState
): YogaFlyerFormState {
  const eyebrow =
    typeof raw.eyebrow === 'string' ? raw.eyebrow.slice(0, 36) : defaults.eyebrow;
  const headline =
    typeof raw.headline === 'string' ? raw.headline.slice(0, 24) : defaults.headline;
  const description =
    typeof raw.description === 'string'
      ? raw.description.slice(0, 160)
      : defaults.description;
  const stackedTitle =
    typeof raw.stackedTitle === 'string'
      ? raw.stackedTitle.slice(0, 36)
      : defaults.stackedTitle;
  const ageLabel =
    typeof raw.ageLabel === 'string' ? raw.ageLabel.slice(0, 20) : defaults.ageLabel;
  const scheduleText =
    typeof raw.scheduleText === 'string'
      ? raw.scheduleText.slice(0, 48)
      : defaults.scheduleText;
  const locationText =
    typeof raw.locationText === 'string'
      ? raw.locationText.slice(0, 48)
      : defaults.locationText;
  const ctaLabel =
    typeof raw.ctaLabel === 'string' ? raw.ctaLabel.slice(0, 20) : defaults.ctaLabel;
  const contactHandle =
    typeof raw.contactHandle === 'string'
      ? raw.contactHandle.slice(0, 36)
      : defaults.contactHandle;
  const poseId: YogaPoseId =
    typeof raw.poseId === 'string' && VALID_POSE_IDS.has(raw.poseId as YogaPoseId)
      ? (raw.poseId as YogaPoseId)
      : defaults.poseId;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    eyebrow,
    headline,
    description,
    stackedTitle,
    ageLabel,
    scheduleText,
    locationText,
    ctaLabel,
    contactHandle,
    poseId,
    paperSize,
    themeId,
  };
}

function toSafeFilename(headline: string, stackedTitle: string): string {
  const combined = `${stackedTitle.replace(/\s+/g, ' ').trim()} ${headline.trim()}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    eyebrow,
    headline,
    description,
    stackedTitle,
    ageLabel,
    scheduleText,
    locationText,
    ctaLabel,
    contactHandle,
    poseId,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof YogaFlyerFormState>(field: K, value: YogaFlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default kids yoga copy, Balancing Reach pose, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headline, stackedTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Flyer Copy */}
      <section aria-labelledby="section-copy" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-copy" className="text-xs font-semibold text-slate-900">
            1. Flyer Copy
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-eyebrow" className="text-xs font-medium text-slate-700">
              Top Eyebrow
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eyebrow.length}/36
            </span>
          </div>
          <input
            id="flyer-eyebrow"
            type="text"
            value={eyebrow}
            maxLength={36}
            onChange={(e) => updateFormField('eyebrow', e.target.value)}
            placeholder="FRESH STARTS FOR THE"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-headline" className="text-xs font-medium text-slate-700">
              Main Headline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {headline.length}/24
            </span>
          </div>
          <input
            id="flyer-headline"
            type="text"
            value={headline}
            maxLength={24}
            onChange={(e) => updateFormField('headline', e.target.value)}
            placeholder="NEW YEAR"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-description" className="text-xs font-medium text-slate-700">
              Class Description
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {description.length}/160
            </span>
          </div>
          <textarea
            id="flyer-description"
            rows={3}
            value={description}
            maxLength={160}
            onChange={(e) => updateFormField('description', e.target.value)}
            placeholder="Inspire your children to develop calmness, focus, and physical fitness..."
            className={`${INPUT_CLASS} min-h-[80px] resize-y leading-relaxed`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-stacked-title" className="text-xs font-medium text-slate-700">
                Stacked Title
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {stackedTitle.length}/36
              </span>
            </div>
            <textarea
              id="flyer-stacked-title"
              rows={3}
              value={stackedTitle}
              maxLength={36}
              onChange={(e) => updateFormField('stackedTitle', e.target.value)}
              placeholder={'YOGA\nFOR\nKIDS'}
              className={`${INPUT_CLASS} min-h-[82px] resize-none leading-snug`}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-age" className="text-xs font-medium text-slate-700">
                Age Group
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ageLabel.length}/20
              </span>
            </div>
            <input
              id="flyer-age"
              type="text"
              value={ageLabel}
              maxLength={20}
              onChange={(e) => updateFormField('ageLabel', e.target.value)}
              placeholder="6+ Age"
              className={INPUT_CLASS}
            />
            <p className="text-[11px] text-slate-500 leading-snug pt-0.5">
              Use line breaks in Stacked Title for up to 3 bold vertical words.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Schedule, CTA & Contact */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            2. Schedule, CTA &amp; Contact
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Schedule optional
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-schedule" className="text-xs font-medium text-slate-700">
              Date &amp; Time <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {scheduleText.length}/48
            </span>
          </div>
          <input
            id="flyer-schedule"
            type="text"
            value={scheduleText}
            maxLength={48}
            onChange={(e) => updateFormField('scheduleText', e.target.value)}
            placeholder="Leave blank to hide"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-location" className="text-xs font-medium text-slate-700">
              Location <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {locationText.length}/48
            </span>
          </div>
          <input
            id="flyer-location"
            type="text"
            value={locationText}
            maxLength={48}
            onChange={(e) => updateFormField('locationText', e.target.value)}
            placeholder="Leave blank to hide"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-cta" className="text-xs font-medium text-slate-700">
                Button Text
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ctaLabel.length}/20
              </span>
            </div>
            <input
              id="flyer-cta"
              type="text"
              value={ctaLabel}
              maxLength={20}
              onChange={(e) => updateFormField('ctaLabel', e.target.value)}
              placeholder="JOIN NOW"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-contact" className="text-xs font-medium text-slate-700">
                Handle / Site
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {contactHandle.length}/36
              </span>
            </div>
            <input
              id="flyer-contact"
              type="text"
              value={contactHandle}
              maxLength={36}
              onChange={(e) => updateFormField('contactHandle', e.target.value)}
              placeholder="@sunshinekidsyoga"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Yoga Pose Illustration */}
      <section aria-labelledby="section-pose" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-pose" className="text-xs font-semibold text-slate-900">
            3. Yoga Pose Illustration
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            3 vector poses
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Yoga pose illustration"
          className="grid grid-cols-3 gap-2"
        >
          {YOGA_POSE_OPTIONS.map((pose) => {
            const isSelected = poseId === pose.id;
            return (
              <button
                key={pose.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('poseId', pose.id)}
                className={`p-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="block text-xs font-semibold text-slate-900 leading-tight">
                  {pose.name}
                </span>
                <span className="mt-1 block text-[11px] text-slate-500 leading-snug">
                  {pose.caption}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) matte flyer paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Select &ldquo;Actual Size&rdquo; in your PDF viewer so margins, plaid backdrops, and
          display typography stay accurately balanced.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Bulletin Board &amp; Handout Ready
          </strong>
          All text and illustrations stay inside a 36 pt (0.5 in) safe margin; choose heavier matte
          paper for studio walls or Ink Saver for school handouts.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Illustration
          </strong>
          Every yoga pose, polka-dot detail, and headline exports as pure scalable vector paths so
          posters stay razor-sharp at any print DPI.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Playful Kids Yoga Flyer Maker"
      toolSubtitle="Customize headlines, age group, schedule, yoga poses & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <KidsYogaFlyerCanvas
          eyebrow={eyebrow}
          headline={headline}
          description={description}
          stackedTitle={stackedTitle}
          ageLabel={ageLabel}
          scheduleText={scheduleText}
          locationText={locationText}
          ctaLabel={ctaLabel}
          contactHandle={contactHandle}
          poseId={poseId}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
