import { useId, useMemo, useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, X } from 'lucide-react';
import { getLang } from '@/i18n';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Kayak-style two-click range picker using the site palette:
 * first click = start date (forest), second click = end date (forest),
 * days in between = sand. Writes a human-readable range string into a
 * hidden input so the surrounding <form> can read it via FormData.
 */

const langToLocale: Record<string, string> = {
  en: 'en-US',
  ar: 'ar',
  fr: 'fr-FR',
  es: 'es-ES',
  zh: 'zh-CN',
  it: 'it-IT',
  pt: 'pt-PT',
};

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function sameDay(a: Date, b: Date): boolean {
  return a.getTime() === b.getTime();
}

function monthMatrix(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1);
  const cells: (Date | null)[] = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(null);
  const days = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  return cells;
}

interface Props {
  name?: string;
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
  onRangeDays?: (days: number) => void;
  variant?: 'default' | 'hero';
  dateRange?: { arrivalDate: string; departureDate: string };
  onDateRangeChange?: (range: { arrivalDate: string; departureDate: string }) => void;
  label?: string;
}

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function fromDateKey(value?: string): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return toDateKey(date) === value ? date : null;
}

export default function DateRangePicker({
  name,
  placeholder,
  value: controlledValue,
  onChange,
  onRangeDays,
  variant = 'default',
  dateRange,
  onDateRangeChange,
  label,
}: Props) {
  const { t } = useTranslation();
  const locale = langToLocale[getLang()] || 'en-US';
  const today = startOfDay(new Date());
  const dateRangeId = useId();
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [start, setStart] = useState<Date | null>(() => fromDateKey(dateRange?.arrivalDate));
  const [end, setEnd] = useState<Date | null>(() => fromDateKey(dateRange?.departureDate));
  const [hovered, setHovered] = useState<Date | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const fmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }),
    [locale]
  );
  const monthFmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
    [locale]
  );
  const weekdayLabels = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(2023, 0, 1 + i)));
  }, [locale]);

  const internalValue = start && end
    ? `${fmt.format(start)} → ${fmt.format(end)}`
    : start
      ? fmt.format(start)
      : '';
  const isHeroVariant = variant === 'hero';
  const containerBorder = isHeroVariant ? 'border-[#716754]' : 'border-[#716754]';
  const rangeDisplay = start && end
    ? `${fmt.format(start)} – ${fmt.format(end)}`
    : start
      ? `${fmt.format(start)} – ${t('booking_cal_pick_end')}`
      : '';
  const value = isHeroVariant ? rangeDisplay : controlledValue ?? internalValue;

  const pick = (day: Date) => {
    if (!start || (start && end)) {
      setStart(day);
      setEnd(null);
      if (onDateRangeChange) onDateRangeChange({ arrivalDate: toDateKey(day), departureDate: '' });
      else onChange?.(fmt.format(day));
    } else if (day.getTime() < start.getTime()) {
      setStart(day);
      if (onDateRangeChange) onDateRangeChange({ arrivalDate: toDateKey(day), departureDate: '' });
      else onChange?.(fmt.format(day));
    } else if (sameDay(day, start)) {
      if (onDateRangeChange) return;
      setEnd(day);
      onChange?.(`${fmt.format(start)} → ${fmt.format(day)}`);
      onRangeDays?.(1);
      setOpen(false);
    } else {
      setEnd(day);
      if (onDateRangeChange) {
        onDateRangeChange({ arrivalDate: toDateKey(start), departureDate: toDateKey(day) });
      } else {
        onChange?.(`${fmt.format(start)} → ${fmt.format(day)}`);
      }
      onRangeDays?.(Math.max(1, Math.round((day.getTime() - start.getTime()) / 86_400_000)));
      setOpen(false);
    }
  };

  const clear = () => {
    setStart(null);
    setEnd(null);
    if (onDateRangeChange) onDateRangeChange({ arrivalDate: '', departureDate: '' });
    else onChange?.('');
  };

  const rangeEnd = end ?? (start && hovered && hovered.getTime() > start.getTime() ? hovered : null);

  const dayClass = (day: Date): string => {
    const isStart = start && sameDay(day, start);
    const isEnd = end && sameDay(day, end);
    const inRange =
      start && rangeEnd && day.getTime() > start.getTime() && day.getTime() < rangeEnd.getTime();
    const isPast = day.getTime() < today.getTime();

    if (isPast) return 'text-[#c9c0ae] cursor-not-allowed';
    if (isStart || isEnd) return 'bg-[#2d5016] text-[#e8d5a3] font-semibold';
    if (inRange) return 'bg-[#e8d5a3] text-[#1a1a0f]';
    return 'text-[#1a1a0f] hover:bg-[#f5edd8]';
  };

  const renderMonth = (year: number, month: number, hideOnMobile = false) => (
    <div className={`w-full sm:w-1/2 px-1 ${hideOnMobile ? 'hidden sm:block' : ''}`}>
      <div className="text-center font-semibold text-[#1a1a0f] mb-2 capitalize">
        {monthFmt.format(new Date(year, month, 1))}
      </div>
      <div className="grid grid-cols-7 text-center text-xs text-[#7a7060] mb-1">
        {weekdayLabels.map((w, i) => (
          <div key={i} className="py-1">{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {monthMatrix(year, month).map((day, i) =>
          day ? (
            <button
              key={i}
              type="button"
              disabled={day.getTime() < today.getTime()}
              onClick={() => pick(day)}
              onMouseEnter={() => setHovered(day)}
              aria-label={fmt.format(day)}
              aria-pressed={Boolean(
                (start && sameDay(day, start)) || (end && sameDay(day, end)),
              )}
              className={`h-9 w-9 mx-auto rounded-full text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2d5016] ${dayClass(day)}`}
            >
              {day.getDate()}
            </button>
          ) : (
            <div key={i} />
          )
        )}
      </div>
    </div>
  );

  const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
  const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;

  return (
    <div ref={rootRef} className="relative">
      {name && <input type="hidden" name={name} value={value} />}
      {label && (
        <span className={`mb-1.5 block text-xs font-semibold ${isHeroVariant ? 'text-white' : 'text-[#4a4535]'}`}>
          {label}
        </span>
      )}
      <div
        className={`w-full flex items-center transition focus-within:ring-2 ${
          isHeroVariant
            ? `min-h-12 rounded-full border ${containerBorder} bg-[#f5edd8] shadow-sm focus-within:border-[#2d5016] focus-within:ring-[#2d5016]/25`
            : `rounded-lg border ${containerBorder} bg-[#faf7f0] focus-within:border-[#2d5016] focus-within:ring-[#2d5016]/20`
        }`}
      >
        <button
          type="button"
          aria-label={label || t('booking_dates_label')}
          aria-haspopup="dialog"
          aria-controls={open ? dateRangeId : undefined}
          aria-expanded={open}
          onClick={() => {
            if (!open && start) {
              setViewYear(start.getFullYear());
              setViewMonth(start.getMonth());
            }
            setOpen(!open);
          }}
          className={`min-w-0 flex-1 flex items-center gap-2 px-4 py-3 focus:outline-none text-left ${
            isHeroVariant ? 'rounded-full px-5' : ''
          }`}
        >
          <CalendarIcon size={17} className="text-[#2d5016] shrink-0" />
          <span className={`flex-1 truncate text-sm ${value ? 'text-[#1a1a0f]' : 'text-[#716754]'}`}>
            {value || placeholder}
          </span>
        </button>
        {value && (
          <button
            type="button"
            aria-label={t('booking_cal_clear')}
            onClick={clear}
            className="p-2 me-2 rounded-full text-[#7a7060] hover:bg-[#e8d5a3]/60 focus:outline-none focus:ring-2 focus:ring-[#2d5016]"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && (
        <div
          id={dateRangeId}
          role="dialog"
          aria-label={t('hero_inquiry_date_range')}
          className={`absolute mt-3 bg-white border border-[#e0d5a3] rounded-2xl shadow-2xl p-4 sm:p-5 ${
            isHeroVariant
              ? 'z-[60] left-0 right-0 max-[767px]:bottom-full max-[767px]:mb-3 max-[767px]:mt-0 min-[768px]:bottom-auto min-[768px]:mb-0 min-[768px]:mt-3 sm:left-auto sm:right-0 sm:w-[620px]'
              : 'z-30 left-0 right-0 sm:right-auto sm:w-[620px]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              aria-label={t('hero_inquiry_calendar_previous')}
              onClick={() => {
                if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
                else setViewMonth(viewMonth - 1);
              }}
              className="p-2 rounded-full hover:bg-[#f5edd8] text-[#2d5016] focus:outline-none focus:ring-2 focus:ring-[#2d5016]"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="text-xs text-[#7a7060]">
              {!start ? t('booking_cal_pick_start') : !end ? t('booking_cal_pick_end') : ''}
            </div>
            <button
              type="button"
              aria-label={t('hero_inquiry_calendar_next')}
              onClick={() => {
                if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
                else setViewMonth(viewMonth + 1);
              }}
              className="p-2 rounded-full hover:bg-[#f5edd8] text-[#2d5016] focus:outline-none focus:ring-2 focus:ring-[#2d5016]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row" onMouseLeave={() => setHovered(null)}>
            {renderMonth(viewYear, viewMonth)}
            {renderMonth(nextYear, nextMonth, true)}
          </div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#f0e8d8] text-xs text-[#7a7060]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#2d5016] inline-block" /> {t('booking_cal_endpoints')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#e8d5a3] inline-block" /> {t('booking_cal_stay')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
