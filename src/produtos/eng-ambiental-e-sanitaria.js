// Mapa da Aprovação CETESB 2026 · Analista Ambiental – Engenharia Ambiental e Sanitária: página /eng-ambiental-e-sanitaria.
// Conteúdo conferido no PDF (sumário nas pp. 2-4, Raio-X da prova na p. 5, mapas 001 a 192 nas pp. 6-197) e no
// Edital CETESB nº 01/2026 (FCC): salário no Anexo I, prova nos Capítulos 7, 9, 10 e 11; data da prova pela retificação de dez/2026.
import { LOJA, PASSOS, amostras } from "./comum.js";

const RAIZ = "../"; // caminho desta página até a raiz do site (a página fica em /eng-ambiental-e-sanitaria)
const ROTA = `${RAIZ}eng-ambiental-e-sanitaria/`;
const IMG = `${RAIZ}img/eng-ambiental-e-sanitaria/`;

/* =====================================================
   CONFIGURAÇÃO: edite só este bloco antes de publicar
   ===================================================== */
const CONFIG = {
  // Link de checkout da Cakto. Enquanto estiver vazio, os botões levam à seção da oferta.
  checkout: "https://pay.cakto.com.br/5rathxp_1505283",
  preco: "R$ 37,99",              // preço à vista
  parcelas: "8x de R$ 5,59",      // parcelamento configurado na Cakto
  numParcelas: "8x de",           // parcelas em destaque
  valorParcela: "R$ 5,59",        // valor da parcela em destaque
  precoDe: "",                    // preço anterior REAL (deixe vazio se não existir: preço "de" falso é propaganda enganosa)
  dataProva: "07/03/2027",
  raiz: RAIZ,
  politica: `${ROTA}privacidade/`,
  termos: `${ROTA}termos/`,
  ...LOJA,
};

const PRODUTO = {
  nome: "Mapa da Aprovação CETESB 2026 · Analista Ambiental – Engenharia Ambiental e Sanitária",
  totalMapas: 192,
  paginas: 197,
  areas: "6 áreas da prova",
  concurso: "Concurso Público CETESB 2026 · Analista Ambiental – Engenharia Ambiental e Sanitária",
  edital: "Edital nº 01/2026 · FCC",
  numeroEdital: "nº 01/2026",
  capa: `${IMG}capa.webp`,
  capaGrande: `${IMG}capa-nova.png`,
};

// Salário do Anexo I do edital: R$ 8.971,98 + R$ 3.051,54 (piso salarial da formação) = R$ 12.023,52.
const HERO = {
  badge: "Mapa da Aprovação · Eng. Ambiental e Sanitária CETESB 2026",
  salario: "R$ 12.023",
  deAte: "do Licenciamento Ambiental à Redação",
  folhaEsq: `${IMG}mapa-105.webp`,
  folhaDir: `${IMG}mapa-050.webp`,
};

// Objetiva = média ponderada: Básicos peso 1, Específicos peso 2 (edital, item 9.2). Nota final = objetiva + redação (item 11.1).
// Percentuais: questões × peso sobre 90 (30 básicas × 1 + 30 específicas × 2).
const PESOS = {
  destaque: "2/3 da nota da objetiva",
  lead:
    "A prova objetiva tem 60 questões: 30 de Conhecimentos Básicos (peso 1), sendo 12 de Língua Portuguesa, 6 de " +
    "Raciocínio Lógico, 6 de Informática e 6 de Noções de Administração Pública, e 30 de Conhecimentos Específicos " +
    "(peso 2). No mesmo dia tem a Discursiva-Redação. Por isso o material dedica 120 dos 192 mapas aos Específicos.",
  regra:
    "🎯 Regra do edital: a objetiva exige média ponderada igual ou superior a 5,00, e só os 246 mais bem classificados " +
    "têm a redação corrigida. A redação vale de 0 a 10, exige nota mínima 5,00 e é somada à objetiva na nota final.",
  partes: [
    {
      grupo: "Específicos", titulo: "Conhecimentos Específicos", mapas: 120, info: "30 questões · peso 2", destaque: "≈ 67% da objetiva", cor: "azul",
      temas: [
        "Licenciamento Ambiental (9 mapas)",
        "Avaliação de Impacto Ambiental (8 mapas)",
        "Ecologia Geral (6 mapas)",
        "Resíduos Sólidos (10 mapas)",
        "Água: Abastecimento e Qualidade (8 mapas)",
        "Hidrologia Básica (4 mapas)",
        "Esgoto e Efluentes (9 mapas)",
        "Recursos Hídricos (3 mapas)",
        "Qualidade do Ar (8 mapas)",
        "Mudanças Climáticas (6 mapas)",
        "Prevenção da Poluição (4 mapas)",
        "Risco Tecnológico (6 mapas)",
        "Áreas Contaminadas (7 mapas)",
        "Processos Industriais (6 mapas)",
        "Recuperação de Áreas Degradadas (2 mapas)",
        "Planejamento Territorial e ZEE (2 mapas)",
        "Geotecnologias (3 mapas)",
        "Meio Ambiente e Sociedade (3 mapas)",
        "Legislação Ambiental (16 mapas)",
      ],
    },
    {
      grupo: "Básicos", titulo: "Língua Portuguesa", mapas: 24, info: "12 questões · peso 1", destaque: "≈ 13% da objetiva", cor: "amarelo",
      temas: [
        "Ortografia, acentuação e crase",
        "Compreensão e interpretação de textos",
        "Gêneros textuais e contexto histórico",
        "Denotação, conotação e figuras de linguagem",
        "Tipos de discurso e intertextualidade",
        "Classes, estrutura e formação de palavras",
        "Sinonímia, antonímia e parônimos",
        "Pontuação e pronomes",
        "Concordância nominal e verbal",
        "Regência, vozes do verbo e tempos verbais",
        "Coordenação, subordinação e conectivos",
        "Reescrita de frases",
      ],
    },
    {
      grupo: "Básicos", titulo: "Raciocínio Lógico", mapas: 12, info: "6 questões · peso 1", destaque: "≈ 7% da objetiva", cor: "laranja",
      temas: [
        "Proposições, conectivos e tabela-verdade",
        "Equivalências e negação",
        "Argumentação e diagramas lógicos",
        "Associação lógica e verdades e mentiras",
        "Sequências e orientação espacial e temporal",
        "Formação de conceitos e princípio da regressão",
        "Porcentagem e proporção",
      ],
    },
    {
      grupo: "Básicos", titulo: "Informática", mapas: 16, info: "6 questões · peso 1", destaque: "≈ 7% da objetiva", cor: "rosa",
      temas: [
        "Hardware, software e Windows 11",
        "Word, Excel e PowerPoint 2024",
        "Navegadores, Outlook e e-mail",
        "Nuvem, Teams e Google Meet",
        "Malware, golpes, senhas, backup e LGPD",
        "Inteligência artificial no trabalho",
      ],
    },
    {
      grupo: "Básicos", titulo: "Noções de Administração Pública", mapas: 18, info: "6 questões · peso 1", destaque: "≈ 7% da objetiva", cor: "roxo",
      temas: [
        "Organizações formais, estrutura e departamentalização",
        "Teorias das organizações",
        "Gestão pública × gestão privada",
        "Princípios da Administração Pública",
        "Gestão de resultados e avaliação de desempenho",
        "Comunicação, processo organizacional e planejamento",
        "Pessoal próprio, terceirizados e contratos",
        "Gestão por processos, projetos e qualidade",
        "Motivação, liderança e processo decisório",
      ],
    },
    {
      grupo: "Discursiva", titulo: "Redação", mapas: 2, info: "1 texto · nota de 0 a 10", destaque: "mínimo 5,00", cor: "verde",
      temas: [
        "Critérios de correção da FCC",
        "Tema até 7 pontos e norma-padrão 3 pontos",
        "Texto dissertativo-argumentativo de 20 a 30 linhas",
        "O que leva à nota zero",
      ],
    },
  ],
};

// Imagens geradas por scripts/gerar_previas.py (--saida img/eng-ambiental-e-sanitaria)
const AMOSTRAS = amostras(IMG, [
  { n: 9, legenda: "Mapa 009 · Licenciamento na CETESB" },
  { n: 13, legenda: "Mapa 013 · EIA × RIMA" },
  { n: 25, legenda: "Mapa 025 · NBR 10.004: classificação de resíduos" },
  { n: 40, legenda: "Mapa 040 · CONAMA 357/2005: classes das águas" },
  { n: 43, legenda: "Mapa 043 · Bacia hidrográfica: índices físicos" },
  { n: 50, legenda: "Mapa 050 · Tanque séptico: NBR 7229/1993" },
  { n: 63, legenda: "Mapa 063 · Qualidade do ar: CONAMA 506/2024" },
  { n: 79, legenda: "Mapa 079 · Árvore de falhas × árvore de eventos" },
  { n: 85, legenda: "Mapa 085 · Valores orientadores e avaliação de risco" },
  { n: 109, legenda: "Mapa 109 · Lei 9.605/1998: responsabilidade e penas" },
  { n: 114, legenda: "Mapa 114 · Código Florestal I: APP" },
  { n: 191, legenda: "Mapa 191 · Redação FCC: critérios e pontuação" },
]);

const DORES = [
  "Edital com 19 assuntos técnicos e prova já em março",
  "Conhecimentos Específicos valendo peso 2",
  "Resoluções CONAMA, NBRs e decretos que se misturam",
  "Lei Geral do Licenciamento (Lei 15.190/2025) ainda nova",
  "Redação que só é corrigida para os 246 primeiros",
  "Resumo próprio que nunca termina",
];

const ANATOMIA = {
  img: `${IMG}mapa-001.webp`,
  alt: "Mapa 001, Licenciamento Ambiental, mostrando todas as partes de um mapa",
  itens: [
    { titulo: "Título, conceito-chave e ideia central", texto: "O tema explicado no topo da página: você pega o fio da meada antes dos detalhes.", ico: "🔑" },
    { titulo: "Blocos coloridos, tabelas e fórmulas", texto: "O conteúdo dividido em quadros visuais, tabelas de classes e limites, fluxos e cálculos resolvidos: a memória grava a estrutura, não o texto corrido.", ico: "🧩" },
    { titulo: "Como cai, cuidado e pegadinha", texto: "O jeito que a FCC cobra o tema e a armadilha marcada antes da prova, não na correção.", ico: "⚠️" },
    { titulo: "Lembre rápido e para fixar", texto: "Os números, prazos e artigos que mais caem num quadro de revisão, e três tarefas para fixar o tema em segundos.", ico: "✅" },
  ],
};

// Fonte oficial do mapa 105: CF/1988, art. 225 (planalto.gov.br).
const COMPARACAO = {
  img: `${IMG}mapa-105.webp`,
  alt: "O mesmo assunto organizado em mapa mental: CF, art. 225, e as competências ambientais",
  rotulo: "CF/88, art. 225 · Do Meio Ambiente",
  credito: "Texto à esquerda: Constituição Federal, art. 225 (fonte pública). À direita: mapa 105.",
  texto: [
    "CONSTITUIÇÃO FEDERAL DE 1988",
    "Art. 225. Todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à sadia qualidade de vida, impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e futuras gerações.",
    "§ 1º Para assegurar a efetividade desse direito, incumbe ao Poder Público:",
    "I - preservar e restaurar os processos ecológicos essenciais e prover o manejo ecológico das espécies e ecossistemas;",
    "II - preservar a diversidade e a integridade do patrimônio genético do País e fiscalizar as entidades dedicadas à pesquisa e manipulação de material genético;",
    "III - definir, em todas as unidades da Federação, espaços territoriais e seus componentes a serem especialmente protegidos, sendo a alteração e a supressão permitidas somente através de lei, vedada qualquer utilização que comprometa a integridade dos atributos que justifiquem sua proteção;",
    "IV - exigir, na forma da lei, para instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, estudo prévio de impacto ambiental, a que se dará publicidade;",
    "V - controlar a produção, a comercialização e o emprego de técnicas, métodos e substâncias que comportem risco para a vida, a qualidade de vida e o meio ambiente;",
    "VI - promover a educação ambiental em todos os níveis de ensino e a conscientização pública para a preservação do meio ambiente;",
    "VII - proteger a fauna e a flora, vedadas, na forma da lei, as práticas que coloquem em risco sua função ecológica, provoquem a extinção de espécies ou submetam os animais a crueldade.",
    "§ 3º As condutas e atividades consideradas lesivas ao meio ambiente sujeitarão os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar os danos causados.",
    "§ 4º A Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal Mato-Grossense e a Zona Costeira são patrimônio nacional, e sua utilização far-se-á, na forma da lei, dentro de condições que assegurem a preservação do meio ambiente, inclusive quanto ao uso dos recursos naturais.",
  ],
};

const PERFIS = [
  { titulo: "Trabalha o dia inteiro e estuda à noite", texto: "Um tema por página, direto ao ponto, no tempo que cabe na sua rotina." },
  { titulo: "Vai fazer a prova de 7 de março", texto: "O conteúdo programático do Edital nº 01/2026 da CETESB para Engenharia Ambiental e Sanitária, na ordem das áreas, sem adaptação genérica." },
  { titulo: "Se perde no emaranhado de leis e resoluções", texto: "Lei 6.938, Lei 9.605, Decreto 6.514, Código Florestal, SNUC e CONAMA 237 em 16 mapas de Legislação Ambiental, com competências, penas e prazos em destaque." },
  { titulo: "Quer revisar a parte técnica de saneamento", texto: "Água, esgoto, resíduos, hidrologia e qualidade do ar com tabelas, fórmulas e os limites das normas (NBR 7229, NBR 10.004, CONAMA 357 e 430)." },
  { titulo: "Faz resumo próprio e não termina nunca", texto: "Os 192 mapas já estão prontos. Use as horas que sobram para resolver questões da FCC e treinar a redação." },
  { titulo: "Gosta de estudar no papel ou na tela", texto: "Formato A4, feito para ler no celular/computador ou imprimir nítido e anotar por cima." },
];

const BENEFICIOS = [
  "100% baseado no Edital CETESB nº 01/2026 (FCC): Conhecimentos Básicos, Específicos e Redação de Analista Ambiental – Engenharia Ambiental e Sanitária",
  "192 mapas em 197 páginas: um tema do edital por página, com a base legal no rodapé",
  "120 mapas só de Conhecimentos Específicos, a parte de peso 2 que vale 2/3 da objetiva",
  "Lei Geral do Licenciamento (Lei 15.190/2025) e LC 140/2011 mapeadas, com competências, licenças e prazos",
  "A pegadinha de prova destacada nos blocos Como cai, Cuidado e Pegadinha",
  "Raio-X da prova e plano de revisão em 24 horas, 7 e 30 dias",
  "Sumário clicável: toque no tema e vá direto ao mapa",
  "Formato A4 para ler no celular, tablet, computador ou imprimir e anotar",
];

const INCLUI = [
  { b: "192 mapas mentais", t: "de uma página, cobrindo as 6 áreas da prova" },
  { b: "120 mapas de Conhecimentos Específicos", t: "a parte de peso 2, do licenciamento às áreas contaminadas" },
  { b: "24 de Língua Portuguesa", t: "a matéria básica com mais questões (12)" },
  { b: "12 de Raciocínio Lógico, 16 de Informática e 18 de Administração Pública", t: "do Windows 11 e Office 2024 à gestão por processos" },
  { b: "2 mapas de Redação", t: "os critérios da FCC e o que zera a nota" },
  { b: "Raio-X da prova e sumário clicável", t: "plano de revisão e acesso direto a cada mapa" },
  { b: "Formato A4", t: "para celular, computador ou impressão" },
];

const FAQ = [
  { p: "Está atualizado para o edital da CETESB de 2026?", r: ["Sim. Os 192 mapas foram produzidos a partir do conteúdo programático do Edital nº 01/2026 da CETESB (banca FCC), para o emprego de Analista Ambiental – Engenharia Ambiental e Sanitária, e conferidos com as normas em vigor em dezembro de 2026, incluindo a Lei Geral do Licenciamento Ambiental (Lei 15.190/2025)."] },
  { p: "Serve para outras áreas de Analista Ambiental?", r: ["O material segue o conteúdo programático de Engenharia Ambiental e Sanitária. Os Conhecimentos Básicos e a Redação são os mesmos para todos os empregos de nível superior, e parte dos Específicos (como licenciamento, avaliação de impacto e legislação ambiental) se repete em outras áreas.", "Mas cada área tem tópicos próprios no edital. Se você concorre a outra área, confira o Anexo III do edital antes de comprar."] },
  { p: "Em que formato recebo o material?", r: ["Um único PDF de 197 páginas em formato A4, com sumário clicável. Abre no celular, no tablet e no computador, e imprime nítido."] },
  { p: "Como e quando recebo o acesso?", r: ["Logo após a confirmação do pagamento, o acesso chega no e-mail informado na compra. No Pix, a confirmação costuma ser imediata; no cartão, assim que a operadora aprova."] },
  { p: "Já estudo por cursinho ou apostila. Serve para mim?", r: ["Serve, e é o uso mais comum: a teoria apresenta o conteúdo, o mapa fixa. Principalmente na legislação ambiental e nas resoluções CONAMA, você ganha velocidade para revisar cada tema em minutos."] },
  { p: "Mapa pronto funciona? Não é melhor fazer o meu?", r: ["Fazer um bom mapa leva horas por tema, e o edital rende 192 mapas em 6 áreas. Com o mapa pronto, você anota por cima do seu jeito e usa essas horas para fazer questões."] },
  { p: "Tem conteúdo para a redação?", r: ["Tem 2 mapas da Discursiva-Redação: os critérios de correção da FCC (tema até 7 pontos e norma-padrão 3 pontos), a estrutura do texto dissertativo-argumentativo de 20 a 30 linhas e o que leva à nota zero. Eles mostram como a banca corrige; o treino de escrita continua com você."] },
  { p: "O material garante aprovação?", r: ["Não. Nenhum material garante aprovação, que depende do seu estudo, da concorrência e da prova. Os mapas ajudam a organizar e a revisar com mais eficiência.", "Eles também não substituem a leitura do edital e dos textos normativos oficiais."] },
  { p: "Tem vínculo com a CETESB ou com a FCC?", r: ["Não. É um material independente e autoral, sem vínculo com a CETESB (Companhia Ambiental do Estado de São Paulo), com a Fundação Carlos Chagas (FCC) ou com qualquer órgão público. Os exemplos \"como cai\" são criados por nós e não são questões de provas anteriores."] },
  { p: "Posso imprimir ou compartilhar?", r: ["Pode imprimir para o seu estudo pessoal. O arquivo é individual: não é permitido revender, redistribuir ou publicar o material."] },
  { p: "Quais são as formas de pagamento?", r: [] }, // preenchida com o CONFIG em Faq.jsx
  { p: "Como funciona a garantia?", r: ["Você tem 7 dias corridos a partir da compra para pedir o reembolso integral pela plataforma de pagamento, sem precisar justificar."] },
];

export default { CONFIG, PRODUTO, HERO, PESOS, AMOSTRAS, DORES, ANATOMIA, COMPARACAO, PERFIS, BENEFICIOS, INCLUI, PASSOS, FAQ };
