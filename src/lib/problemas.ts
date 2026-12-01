/**
 * "Você se identifica com alguma dessas histórias?" (D69): o que a pessoa sente ou está passando
 * quando procura o Hugo, em primeira pessoa, para ela se reconhecer. Substitui a lista de temas
 * da D52, que o Jonathan achou vaga.
 *
 * As frases são rascunho do Claude, a pedido do Jonathan, apoiadas em: a descrição dos três
 * produtos (D61), o manual de conhecimento autoral (camaleões sociais, padrões que se repetem,
 * jogos de poder) e o perfil de quem procura o Hugo descrito pelo Jonathan em 01/12 (chega à beira
 * do colapso). Sem promessa de cura e sem sintoma médico. Revisão do Hugo: P39.
 *
 * Os grupos seguem as três seções da frente pessoal (D66) e levam à seção de cada uma.
 */

export type Grupo = {
  /** Onde a dor aparece. */
  onde: string;
  /** Seção da frente pessoal que trata disso (D66). */
  secao: string;
  href: string;
  dores: string[];
};

export const grupos: Grupo[] = [
  {
    onde: 'Dentro de você',
    secao: 'Terapia intensiva',
    href: '/para-voce/#programa-10s',
    dores: [
      'Cheguei ao meu limite.',
      'Carrego um peso que não sei explicar de onde vem.',
      'Reajo de um jeito que depois nem eu reconheço.',
      'Os mesmos problemas se repetem. Só mudam as pessoas.',
    ],
  },
  {
    onde: 'Em casa e no convívio',
    secao: 'Destravando seu potencial humano',
    href: '/para-voce/#potencial-humano',
    dores: [
      'Em casa, a conversa virou briga ou silêncio.',
      'Vivo me moldando para ser aceito e já não sei quem eu sou.',
      'Tem gente à minha volta que me esgota.',
    ],
  },
  {
    onde: 'No trabalho',
    secao: 'Transformando Potencial em Potência',
    href: '/para-voce/#potencial-corporativo',
    dores: [
      'Estou perdendo para os jogos de poder da empresa.',
      'Não sei se estou na área certa.',
      'Tenho um time e não sei como conduzir.',
    ],
  },
];
