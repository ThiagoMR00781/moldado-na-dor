import { useEffect, useState } from 'react';
import { PlayCircle } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { slugify } from '../lib/slug';

const EXTS = ['mp4', 'webm'];

export default function MethodVideoButton({ method }) {
  const { openLightbox } = useUI();
  const [src, setSrc] = useState(null);
  const slug = slugify(method);

  useEffect(() => {
    let cancelled = false;
    setSrc(null);

    (async () => {
      for (const ext of EXTS) {
        const url = `${import.meta.env.BASE_URL}metodos/${slug}.${ext}`;
        try {
          const res = await fetch(url, { method: 'HEAD' });
          // servidores com fallback de SPA (Vite dev, alguns hosts) respondem
          // 200 com index.html pra qualquer caminho — só conta se for vídeo de fato
          if (res.ok && (res.headers.get('content-type') || '').startsWith('video/')) {
            if (!cancelled) setSrc(url);
            return;
          }
        } catch {
          // arquivo não encontrado nessa extensão — tenta a próxima
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!src) return null;

  return (
    <button
      type="button"
      onClick={() => openLightbox(src, true)}
      title={`Ver vídeo do método: ${method}`}
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-gold hover:text-cream transition-colors"
    >
      <PlayCircle size={15} />
    </button>
  );
}
