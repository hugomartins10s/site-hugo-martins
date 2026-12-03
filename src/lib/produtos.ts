/**
 * Produtos das duas frentes (spec 3.1): caminhos, ordem e o hub de cada frente.
 * O site é uma landing única (D74): cada produto é uma seção da Home, e cada frente também:
 * produtos/pessoal/10s.md → /#programa-10s; a frente pessoal → /#para-voce.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Produto = CollectionEntry<'produtos'>;
export type Frente = Produto['data']['frente'];

export const hubs = {
  pessoal: { nome: 'Para você', caminho: '/#para-voce' },
  empresas: { nome: 'Para empresas', caminho: '/#para-empresas' },
} as const;

/** Âncora da seção do programa (um id HTML não pode começar com número: 10s → programa-10s). */
export const ancoraDoProduto = (p: Produto) => (/^\d/.test(p.id) ? `programa-${p.id}` : p.id);

export const caminhoDoProduto = (p: Produto) => `/#${ancoraDoProduto(p)}`;
/** Página própria de um programa da Lumi (D117): o "Saber mais" dos cards de Para empresas. */
export const paginaDoPrograma = (p: Produto) => `/para-empresas/${p.id}/`;

export async function produtosDaFrente(frente: Frente): Promise<Produto[]> {
  const lista = await getCollection('produtos', (p) => p.data.frente === frente);
  return lista.sort((a, b) => a.data.ordem - b.data.ordem);
}
