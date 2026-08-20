import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { deleteMedia, fetchAllMedia, uploadMedia } from '../lib/api';
import { UPLOAD_ENABLED } from '../lib/config';

const MediaContext = createContext(null);

export function MediaProvider({ children }) {
  const [mediaMap, setMediaMap] = useState(new Map());
  const [loading, setLoading] = useState(UPLOAD_ENABLED);

  const refresh = useCallback(async () => {
    if (!UPLOAD_ENABLED) {
      setLoading(false);
      return;
    }
    try {
      const list = await fetchAllMedia();
      setMediaMap(new Map(list.map((rec) => [rec.exerciseId, rec])));
    } catch (e) {
      console.warn('Não foi possível carregar as fotos do servidor.', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const upload = useCallback(async (exerciseId, exerciseName, file) => {
    const record = await uploadMedia({ exerciseId, exerciseName, file });
    setMediaMap((prev) => {
      const next = new Map(prev);
      next.set(exerciseId, record);
      return next;
    });
    return record;
  }, []);

  const remove = useCallback(
    async (exerciseId) => {
      const rec = mediaMap.get(exerciseId);
      if (!rec) return;
      await deleteMedia(rec.id);
      setMediaMap((prev) => {
        const next = new Map(prev);
        next.delete(exerciseId);
        return next;
      });
    },
    [mediaMap]
  );

  const value = { mediaMap, loading, upload, remove };

  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
}

export function useMedia() {
  const ctx = useContext(MediaContext);
  if (!ctx) throw new Error('useMedia precisa estar dentro de <MediaProvider>');
  return ctx;
}
