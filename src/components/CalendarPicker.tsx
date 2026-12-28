import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { todayISO } from '@/lib/date';

interface Props {
  value: string;
  fallbackDate: string;
  closing?: boolean;
  onCancel: () => void;
  onClear: () => void;
  onDone: (date: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarPicker({ value, fallbackDate, closing = false, onCancel, onClear, onDone }: Props) {
  const initialDate = value || fallbackDate || todayISO();
  const [draftDate, setDraftDate] = useState(value);
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(parseDate(initialDate)));
  const calendarDays = getCalendarDays(visibleMonth);
  const today = todayISO();
  const selectedDate = draftDate ? parseDate(draftDate) : null;
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(visibleMonth);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4" onClick={onCancel}>
      <section className={`relative max-h-[90dvh] w-full max-w-md overflow-y-auto bg-white text-zinc-800 shadow-2xl ${closing ? 'animate-slide-down' : 'animate-slide-up'} dark:bg-zinc-900 dark:text-zinc-100`} onClick={(event) => event.stopPropagation()} aria-label="Choose due date">
        <header className="bg-[#ff1744] px-6 pb-5 pt-4 text-white">
          <p className="text-[15px] font-medium uppercase tracking-wide text-white/80">Due date</p>
          {selectedDate ? <>
            <p className="mt-2 text-[16px] font-medium text-white/85">{selectedDate.getFullYear()}</p>
            <p className="mt-0.5 text-[32px] font-semibold leading-tight">{formatSelectedDate(selectedDate)}</p>
          </> : <p className="mt-3 text-[28px] font-semibold leading-tight">No due date</p>}
        </header>

        <div className="px-5 pb-2 pt-5">
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setVisibleMonth((current) => shiftMonth(current, -1))} className="flex h-11 w-11 items-center justify-center text-zinc-700 transition-colors hover:text-[#ff1744] dark:text-zinc-200" aria-label="Previous month"><ChevronLeft size={29} strokeWidth={2.5} /></button>
            <h2 className="text-[19px] font-semibold capitalize">{monthLabel}</h2>
            <button type="button" onClick={() => setVisibleMonth((current) => shiftMonth(current, 1))} className="flex h-11 w-11 items-center justify-center text-zinc-700 transition-colors hover:text-[#ff1744] dark:text-zinc-200" aria-label="Next month"><ChevronRight size={29} strokeWidth={2.5} /></button>
          </div>

          <div className="mt-4 grid grid-cols-7 text-center text-[14px] font-medium text-zinc-500 dark:text-zinc-400">
            {WEEKDAYS.map((weekday, index) => <span key={`${weekday}-${index}`} className="py-2">{weekday}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-y-1 text-center">
            {calendarDays.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} className="h-11" />;
              const iso = toISO(day);
              const isSelected = iso === draftDate;
              const isToday = iso === today;
              return <button key={iso} type="button" onClick={() => setDraftDate(iso)} className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full text-[16px] transition-colors ${isSelected ? 'bg-[#ff1744] font-semibold text-white' : isToday ? 'font-semibold text-[#ff1744] hover:bg-rose-50 dark:hover:bg-rose-950/40' : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800'}`} aria-label={`Select ${formatAccessibleDate(day)}`} aria-pressed={isSelected}>{day.getDate()}</button>;
            })}
          </div>
        </div>

        <footer className="flex items-center justify-between px-5 pb-5 pt-4 text-[14px] font-bold tracking-wide">
          <button type="button" onClick={onClear} className="px-1 py-3 text-[#ff1744]">DON'T KNOW</button>
          <div className="flex items-center gap-5"><button type="button" onClick={onCancel} className="px-1 py-3 text-zinc-500 dark:text-zinc-400">CANCEL</button><button type="button" onClick={() => onDone(draftDate)} className="px-1 py-3 text-[#ff1744]">DONE</button></div>
        </footer>
      </section>
    </div>
  );
}

function parseDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day) ? new Date(year, month - 1, day) : new Date();
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function shiftMonth(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function getCalendarDays(month: Date): Array<Date | null> {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cellCount = Math.ceil((firstDay + daysInMonth) / 7) * 7;
  return Array.from({ length: cellCount }, (_, index) => index < firstDay || index >= firstDay + daysInMonth ? null : new Date(month.getFullYear(), month.getMonth(), index - firstDay + 1));
}

function toISO(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatSelectedDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(date);
}

function formatAccessibleDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
}
