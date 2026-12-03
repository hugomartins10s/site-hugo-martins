/**
 * As três formações da frente pessoal, para os cards da Home e as seções de /para-voce/.
 * - `secao`: o nome da seção que apresenta o produto (não é o nome do produto), escolhido pelo
 *   Jonathan em 01/12/2026 (D66).
 * - `slogan`: uma linha que explica a seção; rascunho do Claude a pedido do Jonathan (D66),
 *   para revisão.
 * - `resumo`: texto do Jonathan, palavra por palavra (D61). Não parafrasear.
 */

export type Imagem = {
  /** Caminho base em /public/img, sem a largura: `${base}-800.webp` e `${base}-1400.webp`. */
  base: string;
  largura: number;
  altura: number;
  alt: string;
};

export type Formacao = {
  /** Nome da seção que apresenta o produto (D66). */
  secao: string;
  /** Linha explicativa abaixo do nome da seção (D66). */
  slogan: string;
  /** Nome do produto. */
  nome: string;
  href: string;
  resumo: string;
  /** Imagem que apoia o que é a formação (D59), enviada pelo Jonathan. */
  imagem?: Imagem;
  /** De onde saiu, para a revisão. */
  fonte: string;
};

export const formacoes: Formacao[] = [
  {
    secao: 'Terapia intensiva',
    slogan: '10 anos de terapia em 10 sessões.', // texto do Jonathan, 03/12/2026
    nome: '10S',
    href: '/para-voce/#programa-10s',
    resumo:
      'No 10S, a pessoa solta o que vinha carregando e passa a enxergar a própria história com clareza. Entende por que sente e reage como reage e situa o momento de vida em que está. Sai mais leve, com o terreno limpo e bem adubado para plantar o que quiser.',
    fonte: 'Texto do Jonathan, 27/11/2026 (D61)',
    imagem: {
      base: '/img/formacao-10s',
      largura: 1400,
      altura: 939,
      alt: 'Um homem de luvas limpa um terreno cheio de entulho, pneus e sacos de lixo, ao lado de um muro de pedra',
    },
  },
  {
    secao: 'Destravando seu potencial humano',
    slogan: 'O autoconhecimento levado para casa, para a família e para quem está à sua volta.',
    nome: 'Potencial Humano',
    href: '/para-voce/#potencial-humano',
    resumo:
      'O Potencial Humano leva o autoconhecimento para dentro de casa e do convívio. A pessoa passa a entender quem vive ao seu lado, a se comunicar com mais verdade e a ocupar o seu lugar na família, na igreja e nas amizades. O lado transpessoal ganha corpo no cotidiano.',
    fonte: 'Texto do Jonathan, 27/11/2026 (D61)',
    imagem: {
      base: '/img/formacao-potencial-humano',
      largura: 1400,
      altura: 939,
      alt: 'Uma família, o homem, uma mulher e uma criança, planta mudas juntos num terreno limpo e adubado, ao lado de canteiros já crescidos',
    },
  },
  {
    secao: 'Transformando Potencial em Potência',
    slogan: 'O autoconhecimento levado para o trabalho, a carreira e a liderança.',
    nome: 'Potencial Corporativo',
    href: '/para-voce/#potencial-corporativo',
    resumo:
      'O Potencial Corporativo leva o autoconhecimento para o trabalho. A pessoa aprende a ler as relações e as dinâmicas de poder da empresa, descobre se está na área certa, ajusta a carreira com consciência e conduz o time com mais segurança. Assim, a vida profissional ganha clareza, propósito e direção.',
    fonte: 'Texto do Jonathan, 27/11/2026 (D61)',
    imagem: {
      base: '/img/formacao-potencial-corporativo',
      largura: 1400,
      altura: 939,
      alt: 'A horta virou negócio: canteiros organizados, uma loja de hortifrúti com caminhão de entrega e a família na frente, com pessoas trabalhando nos canteiros ao fundo',
    },
  },
];
