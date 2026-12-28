import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Keyboard } from 'lucide-react';

interface Props {
  value: string;
  closing?: boolean;
  onCancel: () => void;
  onDontKnow: () => void;
  onDone: (time: string) => void;
}

type PickerMode = 'hours' | 'minutes';
type Period = 'AM' | 'PM';

interface TimeValue {
  hour: number;
  minute: number;
  period: Period;
}

const HOUR_LABELS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTE_LABELS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export default function TimePicker({ value, closing = false, onCancel, onDontKnow, onDone }: Props) {
  const initialValue = parseTime(value);
  const [hour, setHour] = useState(initialValue.hour);
  const [minute, setMinute] = useState(initialValue.minute);
  const [period, setPeriod] = useState<Period>(initialValue.period);
  const [mode, setMode] = useState<PickerMode>('hours');
  const [manualMode, setManualMode] = useState(false);
  const [manualValue, setManualValue] = useState(formatManualValue(initialValue));
  const [dragging, setDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);
  const selectedAngle = mode === 'hours' ? ((hour % 12) * 30) : (minute * 6);
  const labels = mode === 'hours' ? HOUR_LABELS : MINUTE_LABELS;

  const setManualOpen = () => {
    setManualMode((current) => {
      const next = !current;
      if (next) setManualValue(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
      return next;
    });
  };

  const updateFromPointer = (clientX: number, clientY: number) => {
    const dial = dialRef.current;
    if (!dial) return;
    const rect = dial.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const angle = (Math.atan2(dx, -dy) + Math.PI * 2) % (Math.PI * 2);
    if (mode === 'hours') {
      setHour((Math.round(angle / (Math.PI / 6)) % 12) || 12);
      return;
    }
    setMinute(Math.round(angle / (Math.PI / 30)) % 60);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromPointer(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromPointer(event.clientX, event.clientY);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (mode === 'hours') setMode('minutes');
  };

  const selectHour = (nextHour: number) => {
    setHour(nextHour);
    setMode('minutes');
  };

  const selectMinute = (nextMinute: number) => {
    setMinute(nextMinute);
  };

  const updateManualValue = (nextValue: string) => {
    setManualValue(nextValue);
    const [nextHour, nextMinute] = nextValue.split(':').map(Number);
    if (nextHour >= 1 && nextHour <= 12 && nextMinute >= 0 && nextMinute <= 59) {
      setHour(nextHour);
      setMinute(nextMinute);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4" onClick={onCancel}>
      <section className={`flex h-[57dvh] w-[86vw] min-h-[400px] max-h-[640px] max-w-[430px] flex-col overflow-hidden rounded-[3px] bg-white shadow-2xl ${closing ? 'animate-slide-down' : 'animate-slide-up'} dark:bg-zinc-900`} onClick={(event) => event.stopPropagation()} aria-label="Choose start time">
        <header className="flex h-[23%] min-h-[94px] shrink-0 items-center justify-center bg-[#ff1744] px-5 text-white">
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => { setManualMode(false); setMode('hours'); }} className={`text-[clamp(3rem,13vw,5.25rem)] font-light leading-none transition-colors ${mode === 'hours' && !manualMode ? 'text-white' : 'text-[#ff9caf]'}`} aria-label="Select hour">{hour}</button>
            <span className="pb-1 text-[clamp(3rem,13vw,5.25rem)] font-light leading-none">:</span>
            <button type="button" onClick={() => { setManualMode(false); setMode('minutes'); }} className={`text-[clamp(3rem,13vw,5.25rem)] font-light leading-none transition-colors ${mode === 'minutes' && !manualMode ? 'text-white' : 'text-[#ff9caf]'}`} aria-label="Select minutes">{String(minute).padStart(2, '0')}</button>
            <div className="ml-3 flex flex-col items-start text-[18px] font-medium leading-7"><button type="button" onClick={() => setPeriod('AM')} className={period === 'AM' ? 'text-white' : 'text-[#ff9caf]'}>AM</button><button type="button" onClick={() => setPeriod('PM')} className={period === 'PM' ? 'text-white' : 'text-[#ff9caf]'}>PM</button></div>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col items-center bg-white px-3 pt-4 dark:bg-zinc-900">
          {manualMode ? <div className="flex min-h-0 flex-1 items-center justify-center"><input autoFocus type="text" inputMode="numeric" value={manualValue} onChange={(event) => updateManualValue(event.target.value)} className="w-40 border-b-2 border-[#ff1744] bg-transparent text-center text-[38px] font-light text-zinc-800 outline-none dark:text-white" aria-label="Enter start time" /></div> : <div ref={dialRef} className="relative aspect-square w-[72%] max-w-[290px] shrink-0 touch-none rounded-full bg-[#eeeeee] dark:bg-zinc-800" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={() => { setDragging(false); }}>
            <div className="absolute left-1/2 top-1/2 h-[39%] w-[2px] origin-bottom bg-[#ff1744]" style={{ transform: `translate(-50%, -100%) rotate(${selectedAngle}deg)` }} />
            <span className="absolute left-1/2 top-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff1744]" />
            <span className="absolute z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff1744] text-[16px] text-white" style={indicatorPosition(selectedAngle)}>{mode === 'hours' || minute % 5 === 0 ? (mode === 'hours' ? hour : String(minute).padStart(2, '0')) : <span className="h-1.5 w-1.5 rounded-full bg-white" />}</span>
            {labels.map((label, index) => { const angle = index * 30; const isSelected = mode === 'hours' ? label === hour : label === minute; return <button key={label} type="button" onClick={() => mode === 'hours' ? selectHour(label) : selectMinute(label)} className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[16px] transition-colors ${isSelected ? 'text-white' : 'text-zinc-800 dark:text-zinc-100'}`} style={indicatorPosition(angle)} aria-label={mode === 'hours' ? `Select hour ${label}` : `Select minute ${String(label).padStart(2, '0')}`}>{String(label).padStart(2, '0')}</button>; })}
          </div>}
          <button type="button" onClick={setManualOpen} className={`mr-auto mt-2 flex h-9 w-9 items-center justify-center rounded text-zinc-500 transition-colors hover:text-[#ff1744] dark:text-zinc-400 ${manualMode ? 'text-[#ff1744]' : ''}`} aria-label={manualMode ? 'Back to analog clock' : 'Enter time with keyboard'}><Keyboard size={23} /></button>
        </div>

        <footer className="flex h-[64px] shrink-0 items-center justify-between px-5 text-[14px] font-medium tracking-wide text-[#e91e63]"><button type="button" onClick={onDontKnow} className="px-1 py-3">DON'T KNOW</button><div className="flex items-center gap-5"><button type="button" onClick={onCancel} className="px-1 py-3">CANCEL</button><button type="button" onClick={() => onDone(toTimeString({ hour, minute, period }))} className="px-1 py-3">OK</button></div></footer>
      </section>
    </div>
  );
}

function parseTime(value: string): TimeValue {
  if (!value) {
    const now = new Date();
    const currentHour = now.getHours();
    return { hour: currentHour % 12 || 12, minute: now.getMinutes(), period: currentHour >= 12 ? 'PM' : 'AM' };
  }
  const [rawHour, rawMinute] = value.split(':').map(Number);
  const safeHour = Number.isFinite(rawHour) ? Math.min(23, Math.max(0, rawHour)) : 0;
  const safeMinute = Number.isFinite(rawMinute) ? Math.min(59, Math.max(0, rawMinute)) : 0;
  return { hour: safeHour % 12 || 12, minute: safeMinute, period: safeHour >= 12 ? 'PM' : 'AM' };
}

function toTimeString({ hour, minute, period }: TimeValue): string {
  const hour24 = period === 'PM' ? (hour === 12 ? 12 : hour + 12) : (hour === 12 ? 0 : hour);
  return `${String(hour24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

function formatManualValue({ hour, minute }: TimeValue): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

function indicatorPosition(angle: number): { left: string; top: string } {
  const radians = (angle * Math.PI) / 180;
  return { left: `${50 + Math.sin(radians) * 39}%`, top: `${50 - Math.cos(radians) * 39}%` };
}
