/**
 * As duas frentes (spec 3.1), cada uma com uma frase do que ela é (D115: saiu o "quem compra").
 * Fonte única para o menu, a
 * Home, a página do Hugo e o rodapé. Os produtos de cada frente vêm da navegação.
 */
import navegacao from '../data/navegacao.json';
import { empresa } from './empresa';

const [paraVoce, paraEmpresas] = navegacao.principal;

export const frentes = [
  {
    id: 'pessoal' as const,
    item: paraVoce!,
    marca: empresa.marcas.pessoal.nome,
    quem: 'O trabalho individual, com a própria pessoa.',
    lumi: false,
  },
  {
    id: 'empresas' as const,
    item: paraEmpresas!,
    marca: empresa.marcas.empresas.nome,
    quem: 'Treinamentos para equipes e lideranças.',
    lumi: true,
  },
];

export type Frente = (typeof frentes)[number];

/** A frente de um item da navegação principal, se for uma das duas. */
export const frenteDoItem = (href: string) => frentes.find((f) => f.item.href === href);
