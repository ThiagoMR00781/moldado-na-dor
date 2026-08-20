import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import { formatClock } from '../lib/restTime';
import { useUI } from '../context/UIContext';

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.55);
    osc.onended = () => ctx.close();
  } catch {
    // Web Audio indisponível (ex.: navegador sem suporte) — ignora
  }
}

export default function RestTimer({ seconds }) {
  const { showToast } = useUI();

  const handleComplete = () => {
    beep();
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    showToast('Descanso terminado — bora pra próxima série!');
  };

  const { remaining, running, started, start, pause, reset } = useCountdown(seconds, handleComplete);

  if (!started) {
    return (
      <button
        onClick={start}
        className="mt-2.5 ml-9 inline-flex items-center gap-1.5 border border-dashed border-muted2 text-muted rounded-lg px-2.5 py-1 text-[11px] font-label uppercase tracking-[0.04em] hover:border-gold hover:text-gold transition-colors"
      >
        <Timer size={13} /> Iniciar descanso
      </button>
    );
  }

  const done = !running && remaining === 0;
  const progress = seconds > 0 ? (seconds - remaining) / seconds : 0;

  return (
    <div className="mt-2.5 ml-9 inline-flex items-center gap-2 bg-panel2 border border-gold/20 rounded-lg px-2.5 py-1.5">
      <span className={`font-mono text-[13px] font-bold tabular-nums w-[34px] ${done ? 'text-gold' : 'text-cream'}`}>
        {formatClock(remaining)}
      </span>
      <div className="w-14 h-1 bg-panel3 rounded-full overflow-hidden">
        <div className="h-full bg-gold transition-[width]" style={{ width: `${progress * 100}%` }} />
      </div>
      <button
        onClick={running ? pause : start}
        title={running ? 'Pausar' : done ? 'Reiniciar descanso' : 'Continuar'}
        className="text-gold"
      >
        {running ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <button onClick={reset} title="Zerar" className="text-muted hover:text-gold transition-colors">
        <RotateCcw size={14} />
      </button>
    </div>
  );
}
