/**
 * "Você se identifica com alguma dessas histórias?" (D69, D70): as frases que a pessoa repete
 * para si mesma quando procura o Hugo, para ela se reconhecer.
 *
 * Texto do Jonathan, 03/12/2026, palavra por palavra (D70). Não parafrasear. Substitui o rascunho
 * do Claude em três grupos (D69).
 * As dez primeiras frases são também do Jonathan, 03/12/2026, palavra por palavra (D104).
 *
 * Na Home, as frases correm em três faixas, em sentidos alternados. A ordem aqui é a de leitura;
 * `faixas` só reparte a lista.
 */

export const frasesDaPessoa: string[] = [
  'Eu não posso.',
  'Eu nunca consigo.',
  'Sou inútil.',
  'A vida é uma bosta.',
  'Não tenho dinheiro.',
  'Comigo é sempre assim.',
  'Melhor não incomodar.',
  'Nem sei o que eu quero.',
  'Amanhã eu começo.',
  'Não tive oportunidade.',
  'Não sou bom o suficiente.',
  'Eu não mereço.',
  'Sou um fracasso.',
  'Eu sempre erro.',
  'Me sinto abandonado.',
  'Não era para ser.',
  'Tudo acontece no tempo certo.',
  'A outra parte era a tóxica.',
  'Se Deus quiser...',
  'Se a vida me deu mais esse fardo, tenho que aguentar.',
  'Primeiro os outros, depois eu.',
  'Quem sou eu para opinar?',
  'O que vão pensar de mim?',
  'Dou tudo e ninguém reconhece.',
  'Não me encaixo em lugar nenhum.',
  'Ninguém me entende.',
  'Não sirvo para nada.',
  'Eu deveria ser diferente.',
  'Está ruim, mas está bom.',
  'Preciso provar que sou indispensável.',
];

/** Reparte as frases em `n` faixas, alternando (1ª na faixa 1, 2ª na 2, ...). */
export function faixas(lista: string[], n = 3): string[][] {
  return Array.from({ length: n }, (_, i) => lista.filter((_, j) => j % n === i));
}
