# Como adicionar as fotos dos exercícios

O nome do arquivo é baseado no **nome do exercício** — em minúsculo, sem
acento, com espaços/pontuação virando `_`. Exemplos:

```
"Rosca alternada"              ->  rosca_alternada.jpg
"Elevação lateral no cross"    ->  elevacao_lateral_no_cross.jpg
"Supino inclinado no Smith"    ->  supino_inclinado_no_smith.jpg
```

1. Abra **`LISTA-DE-ARQUIVOS.csv`** desta pasta (dá pra abrir no
   Excel/Google Sheets/Numbers) — lista os 88 exercícios únicos do
   programa, o nome de arquivo esperado pra cada um, e em quais
   semanas/dias ele aparece.
2. Salve a foto nesta mesma pasta, com esse nome exato.
3. Pronto — o site mostra sozinho, e **automaticamente em todas as
   semanas/dias onde aquele exercício aparecer** (já que várias semanas
   reaproveitam os mesmos exercícios, uma foto só já cobre todas as
   ocorrências).

## Já tem fotos baixadas com outros nomes?

Tem um script que importa uma pasta inteira de uma vez, renomeando pro
padrão certo automaticamente (casando pelo nome do exercício, ignorando
acento/maiúsculas/espaços):

```bash
node scripts/importar-fotos.mjs /caminho/para/a/pasta/com/as/fotos
```

Ele copia pra cá os arquivos que conseguiu casar com um exercício, e no
final mostra a lista de quais **não** encontrou correspondência exata
(fica por sua conta renomear esses ou resolver com um typo comum — veja
`ALIASES` no topo do script, é só adicionar uma linha lá).

## Formatos aceitos

- **Fotos**: `.jpg`, `.jpeg`, `.png`, `.webp` ou `.gif`
- **Vídeos**: `.mp4` ou `.webm`

Se seu celular salva em `.heic` (iPhone) ou `.mov`, converta pra `.jpg`/`.mp4`
antes (o app Fotos do iPhone faz isso ao exportar/compartilhar, escolhendo
"Mais Compatível" nas opções, ou use qualquer conversor online).

## Por que isso resolve o problema de perder as fotos

Essas fotos ficam **dentro do projeto**, versionadas junto com o código
(no Git, se você usar). Quando o site é publicado — GitHub Pages, Render,
qualquer host — elas são publicadas junto, como parte dos arquivos do
site. Diferente de fotos enviadas pelo botão "Adicionar foto/vídeo" (que
ficam guardadas no disco do servidor rodando o backend), essas aqui não
dependem de nenhum banco de dados nem de disco que possa ser apagado num
redeploy — elas *são* o próprio site.

## Atualizando a lista

Se você adicionar treinos novos em `src/data/trainingData.js`, rode:

```bash
npm run list-exercises
```

Isso regenera o `LISTA-DE-ARQUIVOS.csv` com os nomes atualizados.

## E o botão de "Adicionar foto/vídeo" que já existia?

Continua funcionando como um extra: para qualquer exercício que **não**
tenha uma foto nesta pasta, o site ainda mostra aquele botão, que salva a
foto pelo backend (`server.js` + banco de dados). Serve bem pra ir
fotografando aos poucos direto do celular na academia — mas lembre que
esse caminho ainda está sujeito ao problema de armazenamento efêmero em
hosts gratuitos, como já explicado no README principal do projeto. As
fotos colocadas *nesta pasta* não têm esse problema.

(Esse botão some sozinho se você fizer o deploy no GitHub Pages, que
desliga essa parte automaticamente já que não existe backend ali.)
