// Quando o front e a API estão no MESMO servidor (dev local com proxy do
// Vite, ou o server.js servindo o dist/), deixe VITE_API_URL vazio — as
// chamadas usam caminho relativo (/api/..., /uploads/...).
//
// Quando o front é um Static Site separado (ex: Render) e a API é um
// serviço à parte, defina VITE_API_URL com a URL pública do backend
// (ex: https://moldado-na-dor-api.onrender.com) no momento do build.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Monta a URL de uma foto/vídeo salvo (para usar em <img>/<video> src). */
export function mediaUrl(filename) {
  return `${API_BASE}/uploads/${filename}`;
}

export async function fetchAllMedia() {
  const res = await fetch(`${API_BASE}/api/media`);
  if (!res.ok) throw new Error('Falha ao buscar as fotos');
  return res.json();
}

export async function uploadMedia({ exerciseId, exerciseName, file }) {
  const dataUrl = await fileToDataUrl(file);
  const res = await fetch(`${API_BASE}/api/media`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exerciseId, exerciseName, dataUrl, mimeType: file.type }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Falha ao enviar o arquivo');
  }
  return res.json();
}

export async function deleteMedia(id) {
  const res = await fetch(`${API_BASE}/api/media/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Falha ao remover o arquivo');
  }
  return res.json();
}
