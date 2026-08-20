# Moldado na Dor — Treinos Oldschool (React + Tailwind)

🔗 **Site publicado:** https://thiagomr00781.github.io/moldado-na-dor/

Site pessoal (React, não app nativo) pra acompanhar o programa de treino
(semanas 1 a 8), com uma galeria de foto/vídeo por exercício salva num
banco de dados simples no servidor.

> **Nota sobre o pedido de "React Native":** o `monte-treinos.zip` que você
> mandou é um projeto **React + Vite** (roda no navegador, com `index.html`
> e `main.jsx`) — não um projeto React Native (que é pra apps nativos
> iOS/Android e usa outra estrutura, com Metro bundler, pastas `ios/`/`android/`
> etc.). Como o scaffold que você já tinha era web, segui em cima dele com
> **React + Tailwind CSS**, que é o que dá pra rodar como site. Se o que você
> quer de verdade é um app nativo instalável (React Native/Expo), me avisa
> que monto isso à parte — é um projeto bem diferente por baixo dos panos.

## Fotos dos exercícios — a forma que não se perde

A forma recomendada de colocar foto em cada exercício agora é **salvar o
arquivo dentro do projeto**, na pasta `public/exercicios/`, com o nome
certo. Veja o passo a passo (e a lista com o nome de arquivo de cada
exercício) em **`public/exercicios/COMO-ADICIONAR-FOTOS.md`**.

Por quê: arquivos ali dentro fazem parte do próprio site publicado — não
dependem de nenhum banco de dados nem de disco de servidor que possa ser
limpo num redeploy (o problema que expliquei antes sobre o plano grátis do
Render). Resumindo o funcionamento:

- Cada arquivo é nomeado a partir do **nome do exercício** (sem acento,
  minúsculo, espaços viram `_`) — ex: "Rosca alternada" ->
  `rosca_alternada.jpg`. A lista completa está em
  `public/exercicios/LISTA-DE-ARQUIVOS.csv` (gerada por
  `npm run list-exercises`). Como o mesmo exercício se repete em várias
  semanas, uma foto só já cobre todas as ocorrências dele.
- Já tem fotos baixadas com outros nomes? `node scripts/importar-fotos.mjs
<pasta>` importa e renomeia tudo de uma vez, casando pelo nome.
- Salve a foto como `public/exercicios/rosca_alternada.jpg` (ou
  `.png`/`.webp`/`.gif`; para vídeo, `.mp4`/`.webm`) e ela aparece sozinha
  em todo card daquele exercício.
- Para exercícios **sem** arquivo nessa pasta, o site ainda mostra o botão
  de "Adicionar foto/vídeo" antigo (upload via backend) como alternativa
  rápida — mas esse caminho continua sujeito ao armazenamento efêmero
  descrito mais abaixo.

> **Quer simplificar ainda mais?** Se você pretende fotografar todos os
> exercícios e colocar tudo em `public/exercicios/`, o backend
> (`server.js` + banco de dados) deixa de ser necessário — o site vira
> 100% estático de novo. Nesse caso dá pra hospedar só no **GitHub Pages**
> (mais simples, sem custo, sem hibernação), em vez de precisar de um Web
> Service separado no Render. Veja a seção **"Deploy no GitHub Pages"**
> abaixo — já vem com o workflow automático pronto.

## Estrutura do projeto

```
├── .github/workflows/
│   └── deploy-gh-pages.yml    ★ builda e publica no GitHub Pages a cada push
├── server.js              backend (Node puro, sem dependências) — só é
│                             necessário para o upload extra via botão
├── package.json
├── vite.config.js          config do Vite (com proxy pra API em dev)
├── tailwind.config.js       tema visual (cores, fontes)
├── postcss.config.js
├── render.yaml               blueprint opcional pra deploy no Render
├── .env.example                exemplo de VITE_API_URL (deploy separado)
├── index.html                    raiz do Vite
├── data/db.json                   "banco de dados" das fotos enviadas
│                                    pelo botão (não das fotos estáticas)
├── uploads/                        fotos/vídeos enviados pelo botão
├── scripts/
│   ├── gerar-lista-exercicios.mjs    gera a LISTA-DE-ARQUIVOS.csv
│   └── importar-fotos.mjs             importa fotos já baixadas em lote
├── public/
│   └── exercicios/                    ★ coloque as fotos aqui ★
│       ├── COMO-ADICIONAR-FOTOS.md
│       └── LISTA-DE-ARQUIVOS.csv
└── src/
    ├── main.jsx                  bootstrap do React
    ├── App.jsx                    layout raiz (header, abas, footer)
    ├── index.css                    diretivas do Tailwind
    ├── data/trainingData.js          os treinos (semanas, dias, exercícios)
    ├── lib/
    │   ├── api.js                     chamadas fetch pra API de mídia
    │   │                                (usa VITE_API_URL se front e API
    │   │                                 estiverem em domínios diferentes)
    │   └── slug.js                     transforma nome do exercício em
    │                                     nome de arquivo (compartilhado
    │                                     entre o app e os scripts)
    ├── hooks/useLocalStorageState.js   estado persistido (semana/dia/feito)
    ├── context/
    │   ├── MediaContext.jsx            carrega/atualiza as fotos do botão
    │   └── UIContext.jsx                 toast + lightbox globais
    ├── components/
    │   ├── ExerciseMedia.jsx             ★ procura a foto estática primeiro
    │   ├── MediaSlot.jsx                   upload via backend (fallback)
    │   └── ...                             Header, WeekTabs, DayTabs, etc.
    └── pages/
        ├── TreinosPage.jsx
        └── DicasPage.jsx
```

## Rodando na sua máquina

Requisito: [Node.js](https://nodejs.org) 18+ instalado.

```bash
npm install
```

Depois, em **dois terminais**:

```bash
# terminal 1 — backend (API + banco de dados de fotos)
npm run server

# terminal 2 — front-end React (com hot reload)
npm run dev
```

Abra **http://localhost:5173** — é aí que o site aparece durante o
desenvolvimento (o Vite encaminha as chamadas de `/api` e `/uploads` pro
backend automaticamente).

## Gerando a versão de produção (um servidor só)

```bash
npm run build      # gera a pasta dist/
npm start          # sobe o backend, que agora também serve o dist/
```

Abra **http://localhost:3001** (ou a porta que você definir em `PORT`).

## Acessando pelo celular (mesma rede Wi-Fi)

1. Rode a versão de produção (`npm run build` + `npm start`), ou rode o
   Vite em modo dev com `--host` (`npx vite --host`) pra ele aceitar
   conexões de outros aparelhos.
2. Descubra o IP local do computador (`ipconfig` no Windows, `ifconfig`/`ip a`
   no Mac/Linux).
3. No celular, na mesma Wi-Fi, acesse `http://SEU-IP:3001` (produção) ou
   `http://SEU-IP:5173` (dev com `--host`).

## Deploy no GitHub Pages (a forma simples — sem backend)

Essa é a opção mais simples de todas: **sem servidor, sem banco de dados,
sem custo, sem hibernação**. Funciona porque, com as fotos vindo da pasta
`public/exercicios/`, o site inteiro roda 100% no navegador — só o botão
extra de "Adicionar foto/vídeo" (que precisa de backend) fica desligado
automaticamente nessa versão.

O projeto já vem com um workflow pronto em
`.github/workflows/deploy-gh-pages.yml` que builda e publica o site
sozinho a cada push.

> Este repositório **já está publicado** em
> https://thiagomr00781.github.io/moldado-na-dor/ — a cada push na `main`,
> o workflow reconstrói e republica o site sozinho. O passo a passo abaixo
> serve de referência caso você clone o projeto pra outra conta/repositório.

### Passo a passo

**1) Suba o projeto pro GitHub**, se ainda não tiver feito:

```bash
git init
git add .
git commit -m "Site de treinos"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git
git push -u origin main
```

**2) Ative o GitHub Pages com origem "GitHub Actions":**

- No repositório, vá em **Settings → Pages**.
- Em **Build and deployment → Source**, escolha **GitHub Actions**
  (não é "Deploy from a branch" dessa vez).

**3) Pronto.** O push do passo 1 já disparou o workflow — acompanhe em
**Actions**, na aba do repositório. Quando terminar (ícone verde), volte
em **Settings → Pages**: o link do site aparece no topo, algo como
`https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

A partir daí, **todo `git push` pra branch `main` redeploya sozinho** —
não precisa rodar `npm run build` nem subir nada manualmente. Inclusive:
se você for adicionando fotos aos poucos em `public/exercicios/` e dando
commit/push, o site atualiza sozinho a cada vez.

### O que o workflow faz por baixo dos panos

- Builda o projeto (`npm run build`) com `VITE_ENABLE_UPLOAD=false`, que
  desliga o botão de upload nessa versão (sem backend pra receber os
  arquivos, ele não faria sentido aparecer).
- Descobre sozinho o caminho certo (`base`) pro seu repositório — se ele
  se chamar `SEU-USUARIO.github.io`, o site fica na raiz do domínio; caso
  contrário, ele ajusta pra `/NOME-DO-REPO/` automaticamente. Não precisa
  editar `vite.config.js` na mão.
- Publica a pasta `dist/` gerada usando as actions oficiais do GitHub
  Pages (`configure-pages` + `upload-pages-artifact` + `deploy-pages`).

### Quer testar essa mesma build localmente antes de subir?

```bash
VITE_ENABLE_UPLOAD=false VITE_BASE_PATH=/NOME-DO-REPO/ npm run build
npm run preview
```

## Deploy no Render.com — front e API separados

> Use esse caminho só se você **ainda quiser** o botão de upload extra
> funcionando de verdade em produção (ou seja, ainda depende do backend).
> Se todas as fotos já estão em `public/exercicios/`, o GitHub Pages
> acima é mais simples e resolve tudo.

Essa é a forma recomendada: o **front-end** vira um **Static Site** (grátis,
serve por CDN, nunca "dorme") e o **backend** vira um **Web Service** (Node)
à parte, só respondendo a API de fotos.

Por que separar? No plano grátis do Render, _Web Services_ hibernam depois
de ~15 min sem uso e levam uns 30-50s pra acordar na visita seguinte. Deixando
tudo junto, o site inteiro ficaria lento nesse primeiro acesso. Separado, só
a galeria de fotos (que fala com a API sob demanda) sofre esse atraso — os
treinos aparecem na hora, sempre, vindos do CDN estático.

### Passo a passo manual

**1) Backend (API + fotos) — "New Web Service"**

- Conecte o repositório no Render.
- Environment: `Node`.
- Build command: `npm install`
- Start command: `node server.js`
- Plan: Free (pra começar).
- Anote a URL pública gerada, algo como
  `https://moldado-na-dor-api.onrender.com`.

**2) Front-end — "New Static Site"**

- Mesmo repositório.
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Em **Environment Variables**, adicione `VITE_API_URL` com a URL do
  passo 1 (ex: `https://moldado-na-dor-api.onrender.com`) — isso precisa
  estar definido **antes do build**, porque o Vite injeta esse valor no
  código nesse momento.
- Em **Redirects/Rewrites**, adicione uma regra `/*` → `/index.html`
  (rewrite), pra recarregar a página funcionar direito.

**3) Fechar o CORS**

- Volte no serviço da API (passo 1) → Environment → adicione
  `CORS_ORIGIN` com a URL do site estático (ex:
  `https://moldado-na-dor-web.onrender.com`). Isso restringe quem pode
  chamar a API só ao seu próprio site (mais seguro que deixar `*`).
- Redeploy o backend pra aplicar.

### Atalho: Blueprint (`render.yaml`)

O projeto já inclui um `render.yaml` na raiz, com os dois serviços
pré-configurados (inclusive já resolvendo a URL da API automaticamente pro
build do front). No Render: **New → Blueprint → conecte o repositório**.
Depois do primeiro deploy, só falta preencher manualmente o `CORS_ORIGIN`
do backend com a URL do site estático (o Render vai pedir esse valor, já
que ele depende de algo que só existe depois do primeiro deploy).

### ⚠️ Sobre o armazenamento das fotos

No plano **gratuito** do Render, o disco do Web Service é _efêmero_: toda
vez que o serviço hiberna e acorda de novo (ou você faz um redeploy), o
sistema de arquivos volta "limpo" — ou seja, `uploads/` e `data/db.json`
**podem ser apagados**. Pra fotos que precisam durar de verdade:

- Assine um plano pago do Render com **Persistent Disk** (a partir do plano
  Starter), que mantém `uploads/`/`data/` entre deploys e reinícios; ou
- Troque o armazenamento por algo externo (ex: Cloudinary, S3/R2) — é uma
  mudança maior no `server.js`, mas dá pra fazer depois, se quiser; ou
- Use uma VPS simples (ex: droplet da DigitalOcean) em vez do Render —
  disco persiste por padrão, sem plano especial.

Railway.app tem o mesmo tipo de trade-off (lá o recurso equivalente se
chama "Volume", também pago).

## Como funciona o banco de dados

De propósito, bem simples: `data/db.json` guarda uma lista de registros, um
por foto/vídeo enviado:

```json
{
  "media": [
    {
      "id": "uuid-gerado",
      "exerciseId": "w1_A_0",
      "exerciseName": "Barra fixa pegada neutra",
      "filename": "uuid-gerado.jpg",
      "mimeType": "image/jpeg",
      "createdAt": "2026-08-10T20:50:58.046Z"
    }
  ]
}
```

O arquivo em si fica em `uploads/`; o `db.json` só sabe "qual arquivo
pertence a qual exercício". Cada exercício guarda 1 foto/vídeo por vez —
enviar um novo substitui o anterior.

Quer trocar por SQLite/Postgres no futuro? A troca fica isolada nas funções
`readDB`/`writeDB` do `server.js` — o React não precisa mudar nada.

## Backup

De vez em quando, copie as pastas `data/` e `uploads/` pra outro lugar
(pendrive, nuvem) — é tudo que você precisa pra não perder as fotos.
