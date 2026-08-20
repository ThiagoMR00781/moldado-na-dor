import { useEffect, useState } from 'react';

function readKey(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Como useState, mas persistido em localStorage e sincronizado
 * de novo sempre que a `key` muda (ex.: trocar de dia de treino).
 */
export function useLocalStorageState(key, initialValue) {
  const [state, setState] = useState(() => readKey(key, initialValue));

  useEffect(() => {
    setState(readKey(key, initialValue));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // localStorage indisponível — ignora silenciosamente
    }
  }, [key, state]);

  return [state, setState];
}
