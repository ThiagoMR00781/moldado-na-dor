import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Cronômetro progressivo (conta pra cima) baseado em timestamp, pra
 * cronometrar a duração do treino todo sem perder precisão em segundo plano.
 */
export function useStopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const startAtRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => setElapsed(Math.floor((Date.now() - startAtRef.current) / 1000));
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running]);

  const start = useCallback(() => {
    startAtRef.current = Date.now() - elapsed * 1000;
    setRunning(true);
  }, [elapsed]);

  const stop = useCallback(() => {
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setElapsed(0);
  }, []);

  return { elapsed, running, start, stop, reset };
}
