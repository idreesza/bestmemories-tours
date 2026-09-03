import { useMemo, useRef, useState, useEffect } from 'react';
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
  name: string;
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
  onRangeDays?: (days: number) => void;
}

export default function DateRangePicker({ name, placeholder, value: controlledValue, onChange, onRangeDays }: Props) {
  const { t } = useTranslation();
  const locale = langToLocale[getLang()] || 'en-US';
  const today = startOfDay(new Date());
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [hovered, setHovered] = useState<Date | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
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
  const value = controlledValue ?? internalValue;

  const pick = (day: Date) => {
    if (!start || (start && end)) {
      setStart(day);
      setEnd(null);
      onChange?.(fmt.format(day));
    } else if (day.getTime() < start.getTime()) {
      setStart(day);
      onChange?.(fmt.format(day));
    } else if (sameDay(day, start)) {
      setEnd(day);
      onChange?.(`${fmt.format(start)} → ${fmt.format(day)}`);
      onRangeDays?.(1);
      setOpen(false);
    } else {
      setEnd(day);
      onChange?.(`${fmt.format(start)} → ${fmt.format(day)}`);
      onRangeDays?.(Math.max(1, Math.round((day.getTime() - start.getTime()) / 86_400_000)));
      setOpen(false);
    }
  };

  const clear = () => {
    setStart(null);
    setEnd(null);
    onChange?.('');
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
              className={`h-9 w-9 mx-auto rounded-full text-sm transition-colors ${dayClass(day)}`}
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
      <input type="hidden" name={name} value={value} />
      <div className="w-full flex items-center border border-[#e0d5c5] rounded-lg focus-within:border-[#2d5016] bg-[#faf7f0]">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="min-w-0 flex-1 flex items-center gap-2 px-4 py-2.5 focus:outline-none text-left"
        >
          <CalendarIcon size={16} className="text-[#2d5016] shrink-0" />
          <span className={`flex-1 truncate ${value ? 'text-[#1a1a0f]' : 'text-[#9c937f]'}`}>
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
        <div className="absolute z-30 mt-2 left-0 right-0 sm:right-auto sm:w-[620px] bg-white border border-[#e0d5c5] rounded-2xl shadow-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => {
                if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
                else setViewMonth(viewMonth - 1);
              }}
              className="p-2 rounded-full hover:bg-[#f5edd8] text-[#2d5016]"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="text-xs text-[#7a7060]">
              {!start ? t('booking_cal_pick_start') : !end ? t('booking_cal_pick_end') : ''}
            </div>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => {
                if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
                else setViewMonth(viewMonth + 1);
              }}
              className="p-2 rounded-full hover:bg-[#f5edd8] text-[#2d5016]"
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
