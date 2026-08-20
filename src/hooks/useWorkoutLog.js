import { localDateKey, localTime } from '../lib/date';
import { useLocalStorageState } from './useLocalStorageState';

/**
 * Registro dos treinos concluídos: um por data (YYYY-MM-DD), com o dia/hora
 * em que o cronômetro do treino foi finalizado, a duração e qual dia do
 * plano (semana + letra) foi feito.
 */
export function useWorkoutLog() {
  const [log, setLog] = useLocalStorageState('md_workout_log', []);

  const today = localDateKey(new Date());
  const todayEntry = log.find((entry) => entry.date === today) || null;

  const finishToday = (weekId, day, durationSeconds) => {
    const now = new Date();
    const rest = log.filter((entry) => entry.date !== today);
    setLog([...rest, { date: today, time: localTime(now), weekId, day, durationSeconds }]);
  };

  const clearToday = () => {
    setLog(log.filter((entry) => entry.date !== today));
  };

  return { todayEntry, finishToday, clearToday };
}
