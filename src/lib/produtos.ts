/**
 * Produtos das duas frentes (spec 3.1): caminhos, ordem e o hub de cada frente.
 * Cada programa é uma seção da página da frente, não uma página própria (D65):
 * produtos/pessoal/10s.md → /para-voce/#programa-10s.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Produto = CollectionEntry<'produtos'>;
export type Frente = Produto['data']['frente'];

export const hubs = {
  pessoal: { nome: 'Para você', caminho: '/para-voce/' },
  empresas: { nome: 'Para empresas', caminho: '/para-empresas/' },
} as const;

/** Âncora da seção do programa (um id HTML não pode começar com número: 10s → programa-10s). */
export const ancoraDoProduto = (p: Produto) => (/^\d/.test(p.id) ? `programa-${p.id}` : p.id);

export const caminhoDoProduto = (p: Produto) =>
  `${hubs[p.data.frente].caminho}#${ancoraDoProduto(p)}`;

export async function produtosDaFrente(frente: Frente): Promise<Produto[]> {
  const lista = await getCollection('produtos', (p) => p.data.frente === frente);
  return lista.sort((a, b) => a.data.ordem - b.data.ordem);
}
