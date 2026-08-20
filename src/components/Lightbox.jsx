import { X } from 'lucide-react';
import { useUI } from '../context/UIContext';

export default function Lightbox() {
  const { lightbox, closeLightbox } = useUI();
  if (!lightbox) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-[200] p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLightbox();
      }}
    >
      <button
        onClick={closeLightbox}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-panel border border-gold/10 text-cream flex items-center justify-center"
        aria-label="Fechar"
      >
        <X size={18} />
      </button>
      {lightbox.isVideo ? (
        <video src={lightbox.url} controls autoPlay playsInline className="max-w-full max-h-[88vh] rounded-lg" />
      ) : (
        <img src={lightbox.url} alt="" className="max-w-full max-h-[88vh] rounded-lg" />
      )}
    </div>
  );
}
