/**
 * Extrai o número total de séries a partir do texto do plano (ex.: "5",
 * "1 aquecimento + 4" -> 5). Soma todos os números encontrados no texto.
 */
export function parseSetsCount(s) {
  if (!s || typeof s !== 'string') return 0;
  const nums = s.match(/\d+/g);
  if (!nums) return 0;
  return nums.reduce((sum, n) => sum + Number(n), 0);
}
