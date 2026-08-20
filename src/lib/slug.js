/**
 * Transforma o nome de um exercício num nome de arquivo "seguro":
 * minúsculo, sem acento, espaços e pontuação viram "_".
 *
 * Ex: "Elevação lateral no cross"  ->  "elevacao_lateral_no_cross"
 *
 * Usado tanto pelo componente que procura a foto (ExerciseMedia) quanto
 * pelos scripts que geram a lista de arquivos e importam fotos já
 * baixadas — os dois lados precisam gerar exatamente o mesmo resultado.
 */
export function slugify(str) {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove acentos
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_') // qualquer coisa que não for letra/número vira "_"
    .replace(/^_+|_+$/g, ''); // tira "_" do começo/fim
}
