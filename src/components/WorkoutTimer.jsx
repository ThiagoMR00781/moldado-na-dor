import { Check, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatDuration } from '../lib/restTime';
import { shortDate, weekdayName } from '../lib/date';

export default function WorkoutTimer({ todayEntry, weekId, day, onFinish, onClear }) {
  const { elapsed, running, start, stop, reset } = useStopwatch();

  if (todayEntry) {
    const now = new Date();
    return (
      <button
        onClick={onClear}
        title="Desmarcar treino de hoje"
        className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl border border-gold/30 bg-gold/10 text-gold py-3 font-label text-[13px] uppercase tracking-[0.06em] hover:bg-gold/15 transition-colors"
      >
        <Check size={16} strokeWidth={3} />
        Treino concluído {weekdayName(now)}, {shortDate(now)} às {todayEntry.time}
        {todayEntry.durationSeconds != null && ` · ${formatDuration(todayEntry.durationSeconds)}`}
      </button>
    );
  }

  if (!running && elapsed === 0) {
    return (
      <button
        onClick={start}
        className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl bg-gold text-[#1a1406] py-3 font-label text-[13px] uppercase tracking-[0.06em] font-semibold hover:brightness-105 transition-[filter]"
      >
        <Timer size={16} /> Iniciar treino
      </button>
    );
  }

  const handleFinish = () => {
    stop();
    onFinish(weekId, day, elapsed);
    reset();
  };

  return (
    <div className="mt-5 flex items-center gap-3 bg-panel2 border border-gold/20 rounded-xl px-4 py-3">
      <span className="font-mono text-[20px] font-bold text-cream tabular-nums flex-1 text-center">
        {formatDuration(elapsed)}
      </span>
      <button onClick={running ? stop : start} title={running ? 'Pausar' : 'Continuar'} className="text-gold">
        {running ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <button onClick={reset} title="Zerar" className="text-muted hover:text-gold transition-colors">
        <RotateCcw size={18} />
      </button>
      <button
        onClick={handleFinish}
        className="rounded-lg bg-gold text-[#1a1406] px-4 py-2 font-label text-[12px] uppercase tracking-[0.05em] font-semibold hover:brightness-105 transition-[filter]"
      >
        Finalizar treino
      </button>
    </div>
  );
}
