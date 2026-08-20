import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Cronômetro regressivo baseado em timestamp (não em contagem de ticks),
 * pra não perder precisão se a aba ficar em segundo plano.
 */
export function useCountdown(seconds, onComplete) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const endAtRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setRemaining(seconds);
    setRunning(false);
    setStarted(false);
  }, [seconds]);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      const left = Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        setRunning(false);
        onCompleteRef.current?.();
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running]);

  const start = useCallback(() => {
    const duration = remaining > 0 ? remaining : seconds;
    endAtRef.current = Date.now() + duration * 1000;
    setRemaining(duration);
    setRunning(true);
    setStarted(true);
  }, [remaining, seconds]);

  const pause = useCallback(() => {
    setRunning(false);
    setRemaining((r) => Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000)));
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setRemaining(seconds);
  }, [seconds]);

  return { remaining, running, started, start, pause, reset };
}
