/**
 * Backend do site "Moldado na Dor".
 * Sem dependências externas — só módulos nativos do Node.js.
 *
 * O que ele faz:
 *  1) Expõe a API /api/media, que guarda num arquivo data/db.json
 *     (um "banco de dados" bem simples) qual foto/vídeo pertence
 *     a qual exercício.
 *  2) Serve os arquivos enviados (fotos/vídeos) a partir de /uploads.
 *  3) Em produção (depois de `npm run build`), também serve os
 *     arquivos estáticos do front-end a partir de /dist.
 *
 * Em desenvolvimento:
 *   node server.js       -> backend em http://localhost:3001
 *   npm run dev           -> front-end (Vite) em http://localhost:5173
 *                            (o Vite encaminha /api e /uploads pro backend)
 *
 * Em produção:
 *   npm run build          -> gera a pasta dist/
 *   node server.js         -> serve dist/ + a API, tudo numa porta só
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = process.env.PORT || 3001;
const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, 'dist');
const UPLOADS_DIR = path.join(ROOT, 'uploads');
const DB_FILE = path.join(ROOT, 'data', 'db.json');

const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25MB por arquivo

// Quando o front-end roda num domínio separado (ex: Static Site do Render
// enquanto este backend é um Web Service à parte), o navegador só deixa
// as chamadas fetch passarem se este cabeçalho liberar a origem dele.
// Defina CORS_ORIGIN com a URL exata do front em produção
// (ex: https://moldado-na-dor.onrender.com); em branco, libera geral (*),
// o que é suficiente para uso pessoal mas menos restritivo.
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

function setCORSHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', CORS_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ---------- preparação de pastas/arquivos ----------
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ media: [] }, null, 2));
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const EXT_BY_MIME = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'video/mp4': '.mp4',
  'video/quicktime': '.mov',
  'video/webm': '.webm',
};

// ---------- "banco de dados" (arquivo JSON) ----------
function readDB() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch {
    return { media: [] };
  }
}
function writeDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// ---------- helpers HTTP ----------
function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function safeJoin(baseDir, requestedPath) {
  const target = path.normalize(path.join(baseDir, requestedPath));
  if (!target.startsWith(baseDir)) return null;
  return target;
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendJSON(res, 404, { error: 'Arquivo não encontrado' });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': data.length,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(data);
  });
}

function collectBody(req, maxBytes, cb) {
  let total = 0;
  const chunks = [];
  req.on('data', (chunk) => {
    total += chunk.length;
    if (total > maxBytes) {
      req.destroy();
      cb(new Error('Arquivo muito grande'));
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => cb(null, Buffer.concat(chunks)));
  req.on('error', (err) => cb(err));
}

const NO_BUILD_MESSAGE = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Moldado na Dor</title></head>
<body style="font-family:system-ui;background:#0b0a08;color:#f4efe1;padding:40px;max-width:560px;margin:0 auto">
<h1 style="color:#f4c430">Backend rodando ✔</h1>
<p>Este servidor está de pé e a API (<code>/api/media</code>) já funciona.</p>
<p>Mas ainda não existe uma build do front-end em <code>dist/</code>.</p>
<ul>
  <li>Em <b>desenvolvimento</b>: rode <code>npm run dev</code> em outro terminal e acesse <code>http://localhost:5173</code>.</li>
  <li>Em <b>produção</b>: rode <code>npm run build</code> e depois recarregue esta página.</li>
</ul>
</body></html>`;

// ---------- servidor ----------
const server = http.createServer((req, res) => {
  let url;
  try {
    url = new URL(req.url, `http://${req.headers.host}`);
  } catch {
    sendJSON(res, 400, { error: 'URL inválida' });
    return;
  }
  const pathname = decodeURIComponent(url.pathname);

  setCORSHeaders(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // ---- API: listar todas as mídias ----
  if (pathname === '/api/media' && req.method === 'GET') {
    const db = readDB();
    sendJSON(res, 200, db.media);
    return;
  }

  // ---- API: salvar uma foto/vídeo para um exercício ----
  if (pathname === '/api/media' && req.method === 'POST') {
    collectBody(req, MAX_UPLOAD_BYTES, (err, buf) => {
      if (err) {
        sendJSON(res, 413, { error: err.message });
        return;
      }
      let payload;
      try {
        payload = JSON.parse(buf.toString('utf8'));
      } catch {
        sendJSON(res, 400, { error: 'JSON inválido' });
        return;
      }

      const { exerciseId, exerciseName, dataUrl, mimeType } = payload || {};
      if (!exerciseId || !dataUrl) {
        sendJSON(res, 400, { error: 'Dados incompletos' });
        return;
      }

      const match = /^data:(.+);base64,(.+)$/.exec(dataUrl);
      if (!match) {
        sendJSON(res, 400, { error: 'Formato de arquivo inválido' });
        return;
      }
      const mime = mimeType || match[1];
      const fileBuf = Buffer.from(match[2], 'base64');
      const ext = EXT_BY_MIME[mime] || '.bin';
      const id = crypto.randomUUID();
      const filename = `${id}${ext}`;

      try {
        fs.writeFileSync(path.join(UPLOADS_DIR, filename), fileBuf);
      } catch {
        sendJSON(res, 500, { error: 'Não foi possível salvar o arquivo' });
        return;
      }

      const db = readDB();

      // mantemos só 1 foto/vídeo por exercício: apaga a anterior, se existir
      const previous = db.media.filter((m) => m.exerciseId === exerciseId);
      previous.forEach((m) => {
        const p = path.join(UPLOADS_DIR, m.filename);
        if (fs.existsSync(p)) fs.unlinkSync(p);
      });
      db.media = db.media.filter((m) => m.exerciseId !== exerciseId);

      const record = {
        id,
        exerciseId,
        exerciseName: exerciseName || '',
        filename,
        mimeType: mime,
        createdAt: new Date().toISOString(),
      };
      db.media.push(record);
      writeDB(db);

      sendJSON(res, 201, record);
    });
    return;
  }

  // ---- API: apagar uma foto/vídeo ----
  if (pathname.startsWith('/api/media/') && req.method === 'DELETE') {
    const id = pathname.split('/').filter(Boolean).pop();
    const db = readDB();
    const record = db.media.find((m) => m.id === id);
    if (!record) {
      sendJSON(res, 404, { error: 'Não encontrado' });
      return;
    }
    const filePath = path.join(UPLOADS_DIR, record.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    db.media = db.media.filter((m) => m.id !== id);
    writeDB(db);
    sendJSON(res, 200, { ok: true });
    return;
  }

  // ---- arquivos enviados (fotos/vídeos) ----
  if (pathname.startsWith('/uploads/') && req.method === 'GET') {
    const filePath = safeJoin(UPLOADS_DIR, pathname.replace('/uploads/', ''));
    if (!filePath) {
      sendJSON(res, 403, { error: 'Proibido' });
      return;
    }
    serveFile(res, filePath);
    return;
  }

  // ---- build de produção do front-end (dist/) ----
  if (req.method === 'GET') {
    const hasBuild = fs.existsSync(path.join(DIST_DIR, 'index.html'));
    if (!hasBuild) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(NO_BUILD_MESSAGE);
      return;
    }
    const rel = pathname === '/' ? '/index.html' : pathname;
    let filePath = safeJoin(DIST_DIR, rel);
    if (!filePath) {
      sendJSON(res, 403, { error: 'Proibido' });
      return;
    }
    if (!fs.existsSync(filePath)) {
      // SPA: qualquer rota desconhecida cai no index.html
      filePath = path.join(DIST_DIR, 'index.html');
    }
    serveFile(res, filePath);
    return;
  }

  sendJSON(res, 404, { error: 'Não encontrado' });
});

server.listen(PORT, () => {
  console.log(`✔ Servidor rodando em http://localhost:${PORT}`);
  console.log(`  Fotos/vídeos salvos em: ${UPLOADS_DIR}`);
  console.log(`  Banco de dados (JSON):  ${DB_FILE}`);
});
