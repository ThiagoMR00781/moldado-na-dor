import { Check } from 'lucide-react';
import ExerciseMedia from './ExerciseMedia';
import MethodVideoButton from './MethodVideoButton';
import RestTimer from './RestTimer';
import { parseRestSeconds } from '../lib/restTime';

function Stat({ label, value, highlight, action }) {
  return (
    <div
      className={`bg-panel2 border rounded-lg px-2.5 py-1 text-[11.5px] flex gap-1.5 items-center ${
        highlight ? 'border-gold/30 text-gold' : 'border-gold/10 text-muted'
      }`}
    >
      <span>{label}</span>
      <b className={`font-mono text-[12.5px] font-bold ${highlight ? 'text-gold' : 'text-cream'}`}>{value}</b>
      {action}
    </div>
  );
}

export default function ExerciseCard({ item, idx, weekId, day, setsChecked, kg, onToggleSet, onKgChange }) {
  const exerciseId = `${weekId}_${day}_${idx}`;
  const isCardio = Boolean(item.isCardio);
  const restSeconds = !isCardio ? parseRestSeconds(item.d) : null;
  const done = setsChecked.length > 0 && setsChecked.every(Boolean);

  return (
    <div
      className={`rounded-[14px] border p-3.5 pb-3 relative transition-opacity
        ${isCardio ? 'bg-gradient-to-br from-gold/10 to-gold/[0.02] border-goldDeep' : 'bg-panel border-gold/10'}
        ${done ? 'opacity-55' : ''}`}
    >
      <div className="flex items-start gap-2.5">
        <div
          title={done ? 'Todas as séries feitas' : undefined}
          className={`shrink-0 w-[26px] h-[26px] rounded-md border-[1.5px] flex items-center justify-center mt-0.5
            ${done ? 'bg-gold border-gold text-[#1a1406]' : 'border-goldDim/40 text-transparent'}`}
        >
          <Check size={15} strokeWidth={3} />
        </div>
        <div>
          <span className="inline-block font-label text-[10.5px] tracking-[0.09em] uppercase text-gold bg-gold/10 border border-gold/25 px-2 py-0.5 rounded-full mb-1">
            {item.m}
          </span>
          <div className={`text-[16.5px] font-semibold leading-tight ${isCardio ? 'text-gold' : 'text-cream'}`}>
            <span className="font-mono text-[11px] text-muted2 mr-1.5">{idx + 1}.</span>
            {item.e}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-2.5 ml-9">
        {isCardio ? (
          <Stat label="Duração" value={item.d} />
        ) : (
          <>
            <Stat label="Séries" value={item.s} />
            <Stat label="Reps" value={item.r} />
            <Stat label="Descanso" value={item.d} />
            {item.method && (
              <Stat
                label="Método"
                value={item.method}
                highlight
                action={<MethodVideoButton method={item.method} />}
              />
            )}
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-2.5 ml-9">
        <div className="flex flex-wrap gap-1.5">
          {setsChecked.map((checked, setIdx) => (
            <button
              key={setIdx}
              onClick={() => onToggleSet(idx, setIdx)}
              title={`Série ${setIdx + 1}`}
              className={`w-[26px] h-[26px] rounded-md border-[1.5px] flex items-center justify-center text-[11px] font-mono font-bold transition-colors
                ${checked ? 'bg-gold border-gold text-[#1a1406]' : 'border-goldDim text-gold'}`}
            >
              {checked ? <Check size={14} strokeWidth={3} /> : setIdx + 1}
            </button>
          ))}
        </div>

        {!isCardio && (
          <label className="flex items-center gap-1.5 text-[11.5px] text-muted">
            Carga (kg)
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.5"
              value={kg}
              onChange={(e) => onKgChange(idx, e.target.value)}
              placeholder="0"
              className="w-16 bg-panel2 border border-gold/20 rounded-md px-2 py-1 text-[12.5px] font-mono text-cream focus:outline-none focus:border-gold/50"
            />
          </label>
        )}
      </div>

      {item.obs && (
        <div className="ml-9 mt-2 text-[12.5px] text-muted leading-relaxed pl-2.5 border-l-2 border-goldDim">
          {item.obs}
        </div>
      )}

      {restSeconds !== null && <RestTimer key={exerciseId} seconds={restSeconds} />}

      <ExerciseMedia exerciseId={exerciseId} exerciseName={item.e} />
    </div>
  );
}
