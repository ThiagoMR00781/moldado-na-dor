import { useMemo } from 'react';
import { Check } from 'lucide-react';
import DayTabs from '../components/DayTabs';
import DivisionStrip from '../components/DivisionStrip';
import ExerciseCard from '../components/ExerciseCard';
import WeekTabs from '../components/WeekTabs';
import WorkoutTimer from '../components/WorkoutTimer';
import { WEEKS } from '../data/trainingData';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { useWorkoutLog } from '../hooks/useWorkoutLog';
import { parseSetsCount } from '../lib/sets';

function exerciseSetsTotal(item) {
  return item.isCardio ? 1 : parseSetsCount(item.s);
}

function getSetChecks(setsState, idx, total) {
  const stored = setsState[idx] || [];
  return Array.from({ length: total }, (_, i) => Boolean(stored[i]));
}

export default function TreinosPage() {
  const [weekId, setWeekId] = useLocalStorageState('md_week', 'w1');
  const [day, setDay] = useLocalStorageState('md_day', 'A');
  const { todayEntry, finishToday, clearToday } = useWorkoutLog();

  const week = useMemo(() => WEEKS.find((w) => w.id === weekId) || WEEKS[0], [weekId]);
  const days = Object.keys(week.days);
  const activeDay = days.includes(day) ? day : days[0];
  const dayData = week.days[activeDay];

  const setsKey = `md_sets_${week.id}_${activeDay}`;
  const [sets, setSets] = useLocalStorageState(setsKey, {});
  const kgKey = `md_kg_${week.id}_${activeDay}`;
  const [kg, setKgState] = useLocalStorageState(kgKey, {});

  const toggleSet = (idx, setIdx) => {
    const total = exerciseSetsTotal(dayData.exs[idx]);
    const current = getSetChecks(sets, idx, total);
    current[setIdx] = !current[setIdx];
    setSets({ ...sets, [idx]: current });
  };

  const setKg = (idx, value) => {
    setKgState({ ...kg, [idx]: value });
  };

  const allChecked = dayData.exs.every((item, idx) => {
    const total = exerciseSetsTotal(item);
    return total > 0 && getSetChecks(sets, idx, total).every(Boolean);
  });

  const toggleAllSets = () => {
    const next = { ...sets };
    const target = !allChecked;
    dayData.exs.forEach((item, idx) => {
      const total = exerciseSetsTotal(item);
      next[idx] = Array.from({ length: total }, () => target);
    });
    setSets(next);
  };

  const handleWeekSelect = (id) => {
    const nextWeek = WEEKS.find((w) => w.id === id);
    setWeekId(id);
    if (nextWeek && !Object.keys(nextWeek.days).includes(activeDay)) {
      setDay(Object.keys(nextWeek.days)[0]);
    }
  };

  return (
    <div>
      <WeekTabs weeks={WEEKS} activeWeek={week.id} onSelect={handleWeekSelect} />
      <DivisionStrip division={week.division} note={week.note} />
      <DayTabs
        days={days}
        activeDay={activeDay}
        onSelect={setDay}
        focusText={
          <>
            Treino <b className="text-cream font-semibold">{activeDay}</b> — {dayData.foco}
          </>
        }
      />

      <button
        onClick={toggleAllSets}
        className="flex items-center gap-2 mb-3 text-[12px] text-muted hover:text-gold transition-colors"
      >
        <span
          className={`w-[20px] h-[20px] rounded-md border-[1.5px] flex items-center justify-center
            ${allChecked ? 'bg-gold border-gold text-[#1a1406]' : 'border-goldDim text-gold'}`}
        >
          {allChecked && <Check size={13} strokeWidth={3} />}
        </span>
        Marcar todas as séries do dia
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {dayData.exs.map((item, idx) => (
          <ExerciseCard
            key={`${week.id}_${activeDay}_${idx}`}
            item={item}
            idx={idx}
            weekId={week.id}
            day={activeDay}
            setsChecked={getSetChecks(sets, idx, exerciseSetsTotal(item))}
            kg={kg[idx] || ''}
            onToggleSet={toggleSet}
            onKgChange={setKg}
          />
        ))}
      </div>

      {dayData.obsGeral && <p className="mt-4 text-[12px] text-muted2 text-center italic">{dayData.obsGeral}</p>}

      <WorkoutTimer todayEntry={todayEntry} weekId={week.id} day={activeDay} onFinish={finishToday} onClear={clearToday} />
    </div>
  );
}
