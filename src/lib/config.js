// Controla se o botão "Adicionar foto/vídeo" (upload via backend) aparece.
// Fica ligado por padrão — em builds sem backend (ex: GitHub Pages), o
// workflow de deploy passa VITE_ENABLE_UPLOAD=false na hora do build.
export const UPLOAD_ENABLED = import.meta.env.VITE_ENABLE_UPLOAD !== 'false';
