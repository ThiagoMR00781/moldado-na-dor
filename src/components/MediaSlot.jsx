import { Paperclip, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { useMedia } from '../context/MediaContext';
import { useUI } from '../context/UIContext';
import { mediaUrl } from '../lib/api';

export default function MediaSlot({ exerciseId, exerciseName }) {
  const { mediaMap, upload, remove } = useMedia();
  const { showToast, openLightbox } = useUI();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const rec = mediaMap.get(exerciseId);

  const handlePick = () => inputRef.current?.click();

  const handleChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      await upload(exerciseId, exerciseName, file);
      showToast('Foto salva no banco de dados');
    } catch (err) {
      showToast(err.message || 'Não deu pra salvar (arquivo muito grande?)');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await remove(exerciseId);
      showToast('Foto removida');
    } catch {
      showToast('Não deu pra remover, tenta de novo');
    }
  };

  if (rec) {
    const url = mediaUrl(rec.filename);
    const isVideo = rec.mimeType && rec.mimeType.startsWith('video');
    return (
      <div className="ml-9 mt-3">
        <div className="relative w-[150px] h-[150px] rounded-xl overflow-hidden border border-gold/15 bg-black">
          {isVideo ? (
            <video
              src={url}
              muted
              playsInline
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => openLightbox(url, true)}
            />
          ) : (
            <img
              src={url}
              alt={exerciseName}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => openLightbox(url, false)}
            />
          )}
          <button
            onClick={handleDelete}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center"
            aria-label="Remover mídia"
          >
            <X size={13} />
          </button>
          <span className="absolute bottom-1.5 left-1.5 bg-black/75 text-gold text-[10px] font-mono px-1.5 py-0.5 rounded">
            {isVideo ? 'VÍDEO' : 'FOTO'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-9 mt-3">
      <input ref={inputRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleChange} />
      <button
        onClick={handlePick}
        disabled={busy}
        className="inline-flex items-center gap-2 border border-dashed border-muted2 text-muted text-[11.5px] font-label uppercase tracking-wide px-3 py-2 rounded-lg hover:border-gold hover:text-gold transition-colors disabled:opacity-50 disabled:cursor-wait"
      >
        <Paperclip size={14} />
        {busy ? 'Enviando...' : 'Adicionar foto/vídeo'}
      </button>
    </div>
  );
}
