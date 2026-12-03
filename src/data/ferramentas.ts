/**
 * Ferramentas do Hugo por tema (D77). Fonte: o artefato "Mapa Hugo Martins" do Jonathan (árvore
 * "Ferramentas disponíveis" e a matriz "Conteúdo por produto"). Nada aqui é inventado: os nomes,
 * os tipos e as descrições curtas vêm de lá.
 *
 * - `descricao` só quando o artefato descreve o conteúdo. Notas internas (número de páginas,
 *   "rascunho", "conteúdo só em imagem", autoria de terceiros) ficam fora do site.
 * - Os textos de explicação de cada ferramenta ainda não existem (P43). Ferramenta sem página não
 *   tem link; `conceito` liga a ferramenta à página dela em /metodo/ quando ela existe.
 * - Os dois manuais de PNL de terceiros ficaram de fora: o artefato os trata como referência
 *   interna, não como material do Hugo.
 */

export type Ferramenta = {
  nome: string;
  tipo: string;
  descricao?: string;
  /** id do conceito em src/content/conceitos, quando a ferramenta tem página no Método. */
  conceito?: string;
};

export type TemaFerramentas = {
  id: string;
  nome: string;
  ferramentas: Ferramenta[];
};

export const temasDeFerramentas: TemaFerramentas[] = [
  {
    id: 'metacognicao',
    nome: 'Metacognição',
    ferramentas: [
      {
        nome: 'Mapa de Metacognição, 7 campos',
        tipo: 'Método',
        descricao:
          'Fisiológica, cultural, Matrix, eu presente e passado, religião, álibis, intuição',
        conceito: 'metacognicao',
      },
      { nome: 'Estrutura de trabalho em seis níveis', tipo: 'Método' },
    ],
  },
  {
    id: 'transpessoal',
    nome: 'Transpessoal e energia',
    ferramentas: [
      { nome: 'Reiki da Alma', tipo: 'Método', descricao: 'Método próprio, níveis I a III' },
      { nome: 'Os 5 princípios do “só por hoje”', tipo: 'Técnica' },
      {
        nome: 'Leitura dos 9 chacras e seus arquétipos',
        tipo: 'Método',
        descricao: 'Equilíbrio, falta e excesso de energia',
      },
      { nome: 'Respiração Hui Yin', tipo: 'Técnica' },
      {
        nome: 'Meditação da criança interior',
        tipo: 'Técnica',
        descricao: 'Com as frases de reconciliação',
      },
      { nome: 'Eu e Não Eu', tipo: 'Método', descricao: 'Identidade, sombra e o pacificador' },
      { nome: 'Livro Reiki, uma viagem à Alma', tipo: 'Livro', descricao: 'Editora Viseu' },
    ],
  },
  {
    id: 'inteligencia-emocional',
    nome: 'Inteligência emocional',
    ferramentas: [
      {
        nome: 'E-book Inteligência Emocional',
        tipo: 'E-book',
        descricao: 'Base do curso',
        conceito: 'inteligencia-emocional',
      },
      {
        nome: '3 necessidades emocionais',
        tipo: 'Método',
        descricao: 'Pertencer, compreender, ser útil',
        conceito: 'tres-necessidades-emocionais',
      },
      {
        nome: 'Gatilhos e ancoragens mentais',
        tipo: 'Técnica',
        descricao: 'Respiração, ressignificação, visualização',
      },
      {
        nome: '4 tipos de personalidade',
        tipo: 'Método',
        descricao: 'Analítica, amiável, expressiva, dominante',
      },
      {
        nome: '4 temperamentos e autossabotagem',
        tipo: 'Método',
        descricao: 'Sanguíneo, colérico, melancólico, fleumático',
      },
    ],
  },
  {
    id: 'sombra-e-ego',
    nome: 'Sombra e ego',
    ferramentas: [
      {
        nome: 'Tríade sombria',
        tipo: 'Método',
        descricao: 'Narcisismo, maquiavelismo, psicopatia; como lidar',
      },
      { nome: '6 arquétipos obscuros', tipo: 'Método', descricao: 'Com sinais na fala e no corpo' },
      {
        nome: 'Guia de autoanálise da sombra',
        tipo: 'Técnica',
        descricao: 'Diário, feedback externo, observação, meditação',
      },
      {
        nome: 'Palestra Sombras, as armadilhas do ego',
        tipo: 'Palestra',
        descricao: 'Seis zonas e jogos de poder',
        conceito: 'sombra-e-armadilhas-do-ego',
      },
    ],
  },
  {
    id: 'inteligencia-social',
    nome: 'Inteligência social',
    ferramentas: [
      { nome: 'Apostila Personalidades e Jogos de Poder', tipo: 'Apostila' },
      {
        nome: '21 arquétipos',
        tipo: 'Método',
        descricao: '7 harmoniosos, 7 de dependência, 7 de imposição',
      },
      {
        nome: '10 jogos de poder',
        tipo: 'Método',
        descricao: 'Como reconhecer e como lidar com cada um',
        conceito: 'jogos-de-poder',
      },
      {
        nome: 'Autoanálise de equilíbrio emocional',
        tipo: 'Diagnóstico',
        descricao: 'Radar de 5 eixos',
      },
      {
        nome: 'Destino e os 4 eventos',
        tipo: 'Método',
        descricao: 'Ação, reação, consequência, reformulação',
      },
      {
        nome: '3 tipos de stress',
        tipo: 'Método',
        descricao: 'Emocional, socioprofissional, alimentar',
      },
    ],
  },
  {
    id: 'leitura-do-outro',
    nome: 'Leitura do outro e comunicação',
    ferramentas: [
      { nome: 'Apostila Linguagem Corporal', tipo: 'Apostila', conceito: 'linguagem-corporal' },
      {
        nome: 'Aperto de mão e rapport',
        tipo: 'Slides',
        descricao: 'Mãos, rosto, braços, pernas, cabeça',
      },
      {
        nome: 'Curso de Microexpressões',
        tipo: 'Curso',
        descricao: 'Rostos, 7 expressões, duping delight',
      },
      {
        nome: 'Leitura de Psicomorfologia',
        tipo: 'Diagnóstico',
        descricao: 'Análise de rosto e postura em 30 minutos',
      },
      { nome: 'Palestra Linguagem empática', tipo: 'Palestra' },
      { nome: 'Palavras importam', tipo: 'Técnica', descricao: 'Frases a trocar, pela PNL' },
      {
        nome: 'Tipos de percepção',
        tipo: 'Método',
        descricao: 'Visual, auditivo, cinestésico, indefinido',
      },
      { nome: 'Tipos de inteligência', tipo: 'Slides' },
      {
        nome: 'Mente e perguntas',
        tipo: 'Método',
        descricao: 'Para quê, como, quanto tempo, onde, porquê',
      },
    ],
  },
  {
    id: 'direcao-de-vida',
    nome: 'Direção de vida e metas',
    ferramentas: [
      {
        nome: 'Método GPS',
        tipo: 'Método',
        descricao: 'Quem sou, onde quero chegar, ações, virtudes, renúncias',
        conceito: 'metodo-gps',
      },
      {
        nome: 'Workbook Co-criando',
        tipo: 'Workbook',
        descricao: 'Mapa do ano: decisões, datas, renúncias, ambição',
      },
      { nome: 'Paradoxo da decisão', tipo: 'Método', descricao: '9 passos, da decisão ao sucesso' },
      { nome: '5 áreas da vida e 7 corpos', tipo: 'Formulário', descricao: 'Perguntas por área' },
      {
        nome: 'Mapa de autoanálise mensal',
        tipo: 'Formulário',
        descricao: '3 blocos de perguntas',
      },
      { nome: 'Diário da co-criação', tipo: 'Formulário', descricao: 'Marcos mês a mês' },
      {
        nome: 'Teste das Necessidades',
        tipo: 'Diagnóstico',
        descricao: '8 necessidades e suas prioridades',
      },
      {
        nome: 'Escolhas e Atitudes',
        tipo: 'Planilha',
        descricao: 'Horas da semana, projetadas até 5 anos',
      },
      { nome: 'Regra dos 25%', tipo: 'Planilha', descricao: 'Crescer 25% a cada etapa' },
      { nome: 'Matriz OPTV', tipo: 'Formulário', descricao: '7 setores da vida em 3 prazos' },
      {
        nome: 'Matriz Eventos e Prêmios',
        tipo: 'Formulário',
        descricao: '5 áreas por evento, foco, valores e prêmio',
      },
      { nome: 'Palestra 5 atitudes para dominar a vida', tipo: 'Palestra' },
      { nome: 'Foco, percentagem', tipo: 'Slides' },
    ],
  },
  {
    id: 'lideranca',
    nome: 'Liderança e organizações',
    ferramentas: [
      { nome: 'Apostila Liderança para a Mudança', tipo: 'Apostila' },
      {
        nome: '4 papéis de liderança',
        tipo: 'Método',
        descricao: 'Líder alfa e beta, liderado alfa e beta',
      },
      {
        nome: 'CHAE',
        tipo: 'Método',
        descricao: 'Conhecimento, habilidade, atitude, entendimento',
      },
      { nome: 'Missão, visão e valores', tipo: 'Método' },
      {
        nome: 'Habilidades do líder na mudança',
        tipo: 'Método',
        descricao: 'Comunicação, diferença, erro, aprender, se questionar',
      },
      {
        nome: 'Kaizen, 5S e Poka Yoke',
        tipo: 'Técnica',
        descricao: 'Melhoria contínua e prevenção de erros',
      },
      { nome: 'Técnica Bambu', tipo: 'Técnica', descricao: '3 leis da adaptação' },
      { nome: '5 princípios do rapport de equipe', tipo: 'Método' },
    ],
  },
  {
    id: 'corpo-e-respiracao',
    nome: 'Corpo e respiração',
    ferramentas: [
      { nome: 'Inteligência Respiratória', tipo: 'Apostila', descricao: 'Com Sérgio Abe' },
      {
        nome: 'Técnicas de respiração',
        tipo: 'Técnica',
        descricao: 'Diafragmática, igual, alternada, taoísta',
      },
    ],
  },
];

/**
 * Explicação curta de cada tema, que abre ao tocar no tema no cérebro (D81). RASCUNHO DO CLAUDE,
 * a pedido do Jonathan, montado só com o que o artefato diz das ferramentas de cada tema, sem
 * promessa de resultado. O Hugo revisa (P44).
 */
export const explicacaoDoTema: Record<string, string> = {
  metacognicao:
    'Pensar sobre o próprio pensar: observar de onde vem cada reação (do corpo, da cultura, da história pessoal, das crenças, dos álibis, da intuição) antes de agir por ela.',
  transpessoal:
    'O trabalho com a energia e com o que vai além do eu do dia a dia: o Reiki da Alma, a leitura dos chacras, a respiração e a meditação da criança interior.',
  'inteligencia-emocional':
    'Reconhecer as próprias emoções e o que as dispara, entender as três necessidades emocionais (pertencer, compreender, ser útil) e os traços de personalidade e temperamento.',
  'sombra-e-ego':
    'Olhar para o lado que a gente prefere não ver: as armadilhas do ego, os arquétipos obscuros e a tríade sombria, com um guia para a autoanálise da sombra.',
  'inteligencia-social':
    'Como as pessoas se relacionam: os 21 arquétipos, os jogos de poder, o equilíbrio emocional e os tipos de stress que atravessam a convivência.',
  'leitura-do-outro':
    'Ler o outro pelo corpo, pelo rosto e pela fala, e escolher as palavras para criar rapport.',
  'direcao-de-vida':
    'Saber quem você é, onde quer chegar e o que fazer para isso: o Método GPS e as matrizes, formulários e planilhas que transformam decisões em metas com prazo.',
  lideranca:
    'Liderar e ser liderado na mudança: os papéis de liderança, missão, visão e valores, melhoria contínua e o rapport de equipe.',
  'corpo-e-respiracao':
    'A respiração como ferramenta de trabalho: as técnicas diafragmática, igual, alternada e taoísta.',
};

/**
 * Peso de cada tema em cada produto da frente pessoal, da matriz do artefato: 2 = central,
 * 1 = de apoio; tema ausente não entra. É proposta do artefato, para o Hugo confirmar (P43).
 */
export const pesoPorProduto: Record<string, Record<string, 1 | 2>> = {
  '10s': {
    metacognicao: 2,
    transpessoal: 2,
    'inteligencia-emocional': 2,
    'sombra-e-ego': 2,
    'inteligencia-social': 1,
    'direcao-de-vida': 1,
    'corpo-e-respiracao': 1,
  },
  'potencial-humano': {
    'inteligencia-social': 2,
    'leitura-do-outro': 2,
    'direcao-de-vida': 2,
    transpessoal: 2,
    metacognicao: 1,
    'inteligencia-emocional': 1,
    'sombra-e-ego': 1,
  },
  'potencial-corporativo': {
    lideranca: 2,
    'inteligencia-social': 2,
    'leitura-do-outro': 2,
    'direcao-de-vida': 2,
    metacognicao: 1,
    'inteligencia-emocional': 1,
    'sombra-e-ego': 1,
  },
};

/** Temas de um produto, os centrais primeiro, cada um com o peso. */
export function temasDoProduto(produtoId: string) {
  const pesos = pesoPorProduto[produtoId] ?? {};
  return temasDeFerramentas
    .filter((t) => pesos[t.id])
    .map((t) => ({ ...t, central: pesos[t.id] === 2 }))
    .sort((a, b) => Number(b.central) - Number(a.central));
}
