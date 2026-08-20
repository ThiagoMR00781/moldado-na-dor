// Gera public/exercicios/LISTA-DE-ARQUIVOS.csv a partir de src/data/trainingData.js
// Rode com: npm run list-exercises
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WEEKS } from '../src/data/trainingData.js';
import { slugify } from '../src/lib/slug.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, '..', 'public', 'exercicios', 'LISTA-DE-ARQUIVOS.csv');

// Um exercício com o mesmo nome pode aparecer em várias semanas/dias —
// a foto é a mesma pra todas as ocorrências, então listamos cada nome
// só uma vez, junto com onde ele aparece (pra dar contexto).
const byName = new Map(); // nome -> { musculo, ocorrencias: [] }

for (const week of WEEKS) {
  for (const [day, dayData] of Object.entries(week.days)) {
    dayData.exs.forEach((item) => {
      if (!byName.has(item.e)) {
        byName.set(item.e, { musculo: item.m, ocorrencias: [] });
      }
      byName.get(item.e).ocorrencias.push(`${week.label} ${day}`);
    });
  }
}

const rows = ['nome_do_arquivo;exercicio;musculo;aparece_em'];
for (const [name, info] of [...byName.entries()].sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))) {
  const slug = slugify(name);
  rows.push(`${slug}.jpg;${name};${info.musculo};"${info.ocorrencias.join(', ')}"`);
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, rows.join('\n') + '\n', 'utf8');
console.log(`✔ Lista gerada em ${OUT_FILE}`);
console.log(`  ${rows.length - 1} exercícios únicos ao todo.`);
