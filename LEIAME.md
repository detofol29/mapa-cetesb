# Sites de vendas · Mapa da Aprovação CETESB 2026

React + Vite, com o mesmo design do site da UFMS (ufms.resumosanimados.com.br). Hospedado na Vercel em
https://cetesb.resumosanimados.com.br/, que publica sozinha a cada push na `main`. Duas páginas, mesmo visual:

| Rota | Produto | Dados | Checkout |
|---|---|---|---|
| `/` | Técnico Administrativo (Edital nº 02/2026) | `src/produtos/tecnico-administrativo.js` | Kiwify |
| `/eng-ambiental-e-sanitaria` | Analista Ambiental – Engenharia Ambiental e Sanitária (Edital nº 01/2026) | `src/produtos/eng-ambiental-e-sanitaria.js` | Cakto |

## Rodar e publicar
```
npm install
npm run dev        # http://localhost:5173 e http://localhost:5173/eng-ambiental-e-sanitaria
npm run build      # gera a pasta dist/
npm run preview    # confere o dist/ antes de subir
```
Também funciona em qualquer hospedagem estática que sirva `pasta/index.html` em `/pasta` (Vercel, Netlify, Hostinger etc.).
Os caminhos são relativos.

## Configuração (bloco CONFIG no topo de cada arquivo de `src/produtos/`)
1. `checkout`: link do checkout. Todos os botões usam esse link e repassam ao checkout os parâmetros `utm_*`, `src` e `sck` da visita.
2. `preco`, `parcelas`, `numParcelas` e `valorParcela`: confira se batem com o que foi configurado na plataforma.
   Técnico: R$ 37,90 ou 8x de R$ 5,51 (Kiwify). Eng. Ambiental: R$ 37,99 ou 8x de R$ 5,59 (Cakto).
3. `precoDe`: só preencha se esse preço foi MESMO praticado antes. Preço "de" falso é propaganda enganosa.
4. `dataProva`: aparece no topo, no hero e no fechamento ("A PROVA É DIA 7 DE MARÇO").
5. `razaoSocial`, `cnpj` e `email` (GD SOFTWARE · 63.787.420/0001-80) ficam em `src/produtos/comum.js` e aparecem no rodapé;
   nas páginas de privacidade e termos estão escritos no texto.
6. Meta Pixel (ID 1471245511608851): está no `index.html`, no `eng-ambiental-e-sanitaria/index.html` e nas páginas de
   privacidade e termos das duas rotas; para trocar, altere em todos. O site envia só PageView. InitiateCheckout e Purchase
   são disparados pela plataforma de pagamento no checkout (Kiwify e Cakto, com o pixel configurado no produto).
   Não dispare InitiateCheckout no site: duplica.

## Onde fica cada coisa
- Textos, listas, FAQ, amostras da galeria e configuração de cada produto: `src/produtos/`
- Uma seção por arquivo, igual para todos os produtos: `src/secoes/` (os dados chegam por `useProduto()`, de `src/produto.js`)
- Cores e layout: `src/estilos.css`
- Entradas: `index.html` → `src/main.jsx`; `eng-ambiental-e-sanitaria/index.html` → `src/main-eng-ambiental.jsx`
- Privacidade e termos: `public/privacidade/`, `public/termos/` (Técnico, Kiwify) e
  `public/eng-ambiental-e-sanitaria/privacidade/`, `public/eng-ambiental-e-sanitaria/termos/` (Eng. Ambiental, Cakto)

Para outra página de produto: copie um arquivo de `src/produtos/`, crie `<rota>/index.html` e `src/main-<produto>.jsx`
como os da Eng. Ambiental, e acrescente a rota em `vite.config.js` (`PASTAS` e `build.rollupOptions.input`).

## Imagens dos mapas
```
py -I scripts/gerar_previas.py "../mapa-cetesb/Mapa da Aprovação CETESB 2026 - Técnico Administrativo.pdf" --capa "../mapa-cetesb/Mapa visual da aprovação na CETESB.png"
py -I scripts/gerar_previas.py "<PDF da Eng. Ambiental>" --saida img/eng-ambiental-e-sanitaria 1 9 13 25 40 43 50 63 79 85 105 109 114 191
```
Gera em `public/<saida>/` (padrão `img`) `capa-nova.png`, `capa.webp`, `capa.jpg` (a partir de `--capa`; sem ele, da página 1
do PDF) e `mapa-NNN.webp` (a página de cada mapa é achada pelo texto "MAPA N •"). Sem números extras, gera os 12 da galeria
do Técnico; o mapa 58 (seção "Um mapa mental para cada tema") é gerado passando `58`. Se mudar os mapas, atualize `AMOSTRAS`
no arquivo do produto. Requer `pypdfium2` e `Pillow`.

## Dados dos editais usados nas páginas
**Técnico Administrativo**: Edital nº 02/2026 (CETESB, FCC), publicado em 10/11/2026: prova objetiva em 07/03/2027 (manhã,
3 horas), 60 questões: Conhecimentos Básicos peso 1 (Português 10, Matemática e Raciocínio Lógico 10, Informática 5, Noções
de Administração Pública 5) e Conhecimentos Específicos peso 2 (30). Aprovação com média ponderada ≥ 5,00; habilitados até a
140ª posição. O sumário do PDF cobre todos os tópicos do Anexo III para Técnico Administrativo.

**Analista Ambiental – Engenharia Ambiental e Sanitária**: Edital nº 01/2026 (CETESB, FCC, nível superior). Salário
R$ 8.971,98 + R$ 3.051,54 de piso salarial da formação = R$ 12.023,52 (Anexo I). Prova objetiva e Discursiva-Redação no
mesmo dia, 4h30; o edital previa 21/02/2027 (tarde) e, segundo a Gran Cursos (17/12/2026), a retificação de dez/2026
remarcou as provas do concurso para 07/03/2027 (a retificação conferida no PDF foi só a do Edital 02/2026). 60 questões:
Básicos peso 1 (Português 12, Raciocínio Lógico 6, Informática 6, Noções de Administração Pública 6) e Específicos peso 2
(30); objetiva habilita com média ponderada ≥ 5,00 (item 9.3). Redação corrigida só até a 246ª posição (item 10.2), de 0 a 10,
mínimo 5,00 (item 10.12.1), e somada à objetiva na nota final (item 11.1). O PDF tem 192 mapas em 197 páginas (120 de
Específicos, 72 de Básicos e Redação).
