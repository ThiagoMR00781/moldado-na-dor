// Importa fotos já baixadas (com qualquer nome de arquivo) pra dentro de
// public/exercicios/, renomeando pro padrão que o site espera
// (slug do NOME do exercício, ex: "rosca_alternada.jpeg").
//
// Uso:
//   node scripts/importar-fotos.mjs <pasta-com-as-fotos>
//
// O script tenta casar cada arquivo com um exercício pelo nome (ignorando
// acentos, maiúsculas/minúsculas e espaços/hífens/underscores). Arquivos
// sem correspondência exata NÃO são movidos — ficam listados no final
// pra você renomear na mão.
//
// Pequenos apelidos/typos conhecidos podem ser resolvidos aqui em ALIASES,
// sem precisar renomear o arquivo original.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WEEKS } from '../src/data/trainingData.js';
import { slugify } from '../src/lib/slug.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEST_DIR = path.join(__dirname, '..', 'public', 'exercicios');

// slug do arquivo (como baixado)  ->  nome exato do exercício
const ALIASES = {
  rosca_alterada: 'Rosca alternada',
};

const srcDir = process.argv[2];
if (!srcDir) {
  console.error('Uso: node scripts/importar-fotos.mjs <pasta-com-as-fotos>');
  process.exit(1);
}
if (!fs.existsSync(srcDir)) {
  console.error(`Pasta não encontrada: ${srcDir}`);
  process.exit(1);
}

// monta slug -> nome do exercício, a partir dos dados de treino
const slugToName = new Map();
for (const week of WEEKS) {
  for (const dayData of Object.values(week.days)) {
    dayData.exs.forEach((item) => {
      slugToName.set(slugify(item.e), item.e);
    });
  }
}
for (const [aliasSlug, name] of Object.entries(ALIASES)) {
  slugToName.set(aliasSlug, name);
}

fs.mkdirSync(DEST_DIR, { recursive: true });

const files = fs.readdirSync(srcDir).filter((f) => fs.statSync(path.join(srcDir, f)).isFile());

const imported = [];
const skipped = [];

for (const file of files) {
  const ext = path.extname(file);
  const base = path.basename(file, ext);
  const slug = slugify(base);
  const exerciseName = slugToName.get(slug);

  if (!exerciseName) {
    skipped.push(file);
    continue;
  }

  const destName = `${slugify(exerciseName)}${ext.toLowerCase()}`;
  fs.copyFileSync(path.join(srcDir, file), path.join(DEST_DIR, destName));
  imported.push({ file, destName, exerciseName });
}

console.log(`✔ ${imported.length} foto(s) importada(s) para ${DEST_DIR}\n`);
imported.forEach((i) => console.log(`  ${i.file}  ->  ${i.destName}   (${i.exerciseName})`));

if (skipped.length) {
  console.log(`\n⚠ ${skipped.length} arquivo(s) SEM correspondência exata (não foram movidos):`);
  skipped.forEach((f) => console.log(`  ${f}`));
  console.log(
    '\nRenomeie esses arquivos pra bater com um nome de exercício (veja LISTA-DE-ARQUIVOS.csv),' +
      '\nou adicione um apelido em ALIASES no topo deste script, e rode de novo.'
  );
}

// quantos exercícios ainda ficam sem nenhuma foto depois dessa importação
const existing = new Set(fs.readdirSync(DEST_DIR).map((f) => slugify(path.basename(f, path.extname(f)))));
const missing = [...new Set(slugToName.values())].filter((name) => !existing.has(slugify(name)));
console.log(`\nℹ ${missing.length} exercício(s) ainda sem foto.`);
