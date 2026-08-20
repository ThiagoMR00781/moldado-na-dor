/**
 * Converte o texto de descanso do plano de treino (ex.: "2 a 3 min",
 * "45 seg", "1 min") no número de segundos que o cronômetro deve usar.
 *
 * Quando o texto é uma faixa ("X a Y min"), usa o valor maior — melhor
 * garantir o descanso completo do que cortar cedo demais.
 *
 * Retorna null para textos que não representam um tempo de descanso
 * (ex.: "—", duração de cardio em minutos maiores, observações livres).
 */
export function parseRestSeconds(d) {
  if (!d || typeof d !== 'string') return null;
  const trimmed = d.trim();

  const rangeMin = /^(\d+)\s*a\s*(\d+)\s*min$/i.exec(trimmed);
  if (rangeMin) return Number(rangeMin[2]) * 60;

  const singleMin = /^(\d+)\s*min$/i.exec(trimmed);
  if (singleMin) return Number(singleMin[1]) * 60;

  const seg = /^(\d+)\s*seg$/i.exec(trimmed);
  if (seg) return Number(seg[1]);

  return null;
}

export function formatClock(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Como formatClock, mas mostra horas também quando passa de 60 min —
 * usado no cronômetro do treino todo, que pode passar de 1h.
 */
export function formatDuration(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}
