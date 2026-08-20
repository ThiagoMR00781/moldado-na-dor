import { createContext, useCallback, useContext, useRef, useState } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2200);
  }, []);

  const [lightbox, setLightbox] = useState(null); // { url, isVideo } | null
  const openLightbox = useCallback((url, isVideo) => setLightbox({ url, isVideo }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const value = { showToast, toastMsg, toastVisible, lightbox, openLightbox, closeLightbox };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI precisa estar dentro de <UIProvider>');
  return ctx;
}
