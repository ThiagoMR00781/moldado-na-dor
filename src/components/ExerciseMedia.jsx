import { useState } from 'react';
import { useUI } from '../context/UIContext';
import { UPLOAD_ENABLED } from '../lib/config';
import { slugify } from '../lib/slug';
import MediaSlot from './MediaSlot';

// Extensões tentadas nessa ordem — a primeira que existir na pasta
// public/exercicios/ é a usada. Assim não importa se a foto foi salva
// como .jpg, .png, .webp, .gif etc.
const CANDIDATES = [
  { ext: 'jpg', type: 'image' },
  { ext: 'jpeg', type: 'image' },
  { ext: 'png', type: 'image' },
  { ext: 'webp', type: 'image' },
  { ext: 'gif', type: 'image' },
  { ext: 'mp4', type: 'video' },
  { ext: 'webm', type: 'video' },
];

/**
 * Mostra a foto/vídeo de public/exercicios/<slug-do-nome>.<ext>, se
 * existir — esse arquivo fica versionado junto com o código, então nunca
 * some. O nome é baseado no NOME do exercício (ex: "Rosca alternada" ->
 * "rosca_alternada"), não na posição dele na semana — assim uma foto só
 * serve automaticamente pra todo lugar onde aquele exercício aparece.
 *
 * Se nenhuma extensão for encontrada, cai de volta no upload via backend
 * (MediaSlot), que continua funcionando como extra pros exercícios que
 * você ainda não fotografou.
 */
export default function ExerciseMedia({ exerciseId, exerciseName }) {
  const { openLightbox } = useUI();
  const [idx, setIdx] = useState(0);
  const [exhausted, setExhausted] = useState(false);
  const slug = slugify(exerciseName);

  if (exhausted) {
    if (!UPLOAD_ENABLED) return null;
    return <MediaSlot exerciseId={exerciseId} exerciseName={exerciseName} />;
  }

  const candidate = CANDIDATES[idx];
  const src = `${import.meta.env.BASE_URL}exercicios/${slug}.${candidate.ext}`;
  const isVideo = candidate.type === 'video';

  const handleError = () => {
    if (idx + 1 < CANDIDATES.length) {
      setIdx(idx + 1);
    } else {
      setExhausted(true);
    }
  };

  return (
    <div className="ml-9 mt-3">
      <button
        type="button"
        onClick={() => openLightbox(src, isVideo)}
        className="relative block w-[150px] h-[150px] rounded-xl overflow-hidden border border-gold/15 bg-black"
      >
        {isVideo ? (
          <video src={src} muted playsInline onError={handleError} className="w-full h-full object-cover" />
        ) : (
          <img src={src} alt={exerciseName} onError={handleError} className="w-full h-full object-cover" />
        )}
      </button>
    </div>
  );
}
