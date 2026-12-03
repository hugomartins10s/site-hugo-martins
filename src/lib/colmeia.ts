/**
 * Rede neural em forma de favo de mel, uma colmeia (D101): o mesmo esquema do cérebro (D79) e da
 * árvore (D90), com cada ferramenta e cada tema num alvéolo hexagonal. Os alvéolos se encaixam
 * num favo arredondado. Os temas centrais ocupam a parte esquerda do favo e os de apoio a
 * direita; em cada parte, cada tema ganha uma faixa de alvéolos, de cima para baixo, na ordem da
 * lista. Assim os rótulos de fora ficam na ordem do passeio.
 *
 * As ligações seguem a grade do favo: dentro de um tema, cada alvéolo liga ao vizinho que o
 * aproxima do núcleo (retas de circuito nos centrais, curvas nos de apoio). Entre temas
 * vizinhos, uma ponte tracejada. O alvéolo acende junto com o tema.
 *
 * Determinístico: só geometria, sem sorteio.
 */
import { temasDoProduto } from '../data/ferramentas';
import {
  circuito,
  curva,
  posicionaRotulos,
  W,
  type Aresta,
  type Lado,
  type NoCerebro,
  type P,
  type Rotulo,
  type Silhueta,
} from './cerebro';

const MEIO = W / 2;
const CENTRO = { x: MEIO, y: 292 };
const S = 37; // raio do hexágono (centro até o vértice)
const PASSO_X = Math.sqrt(3) * S; // distância entre centros na mesma linha
const PASSO_Y = 1.5 * S; // distância entre linhas
const FOLGA = 3.5; // espaço entre alvéolos

const f = (n: number) => n.toFixed(1);

/** Hexágono de ponta para cima, um pouco menor que o alvéolo (deixa a fresta do favo). */
function hexagono(c: P, r = S - FOLGA): string {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return { x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) };
  });
  return `M${pts.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}Z`;
}

/** Os `n` alvéolos mais perto do centro, numa forma de favo levemente oval. */
function favo(n: number): P[] {
  const cand: (P & { d: number })[] = [];
  for (let lin = -8; lin <= 8; lin++) {
    for (let col = -10; col <= 10; col++) {
      const x = CENTRO.x + col * PASSO_X + (lin % 2 ? PASSO_X / 2 : 0);
      const y = CENTRO.y + lin * PASSO_Y;
      // Oval mais largo que alto; o desempate leve evita formas tortas.
      const d = Math.hypot((x - CENTRO.x) / 1.18, y - CENTRO.y) + (x - CENTRO.x) * 1e-3;
      cand.push({ x, y, d });
    }
  }
  return cand
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map(({ x, y }) => ({ x, y }));
}

const vizinhos = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y) < PASSO_X * 1.05;

/** Contorno oval em volta do favo, para as guias dos rótulos saírem da borda. */
function contorno(cel: P[]): P[] {
  const rx = Math.max(...cel.map((c) => Math.abs(c.x - CENTRO.x))) + S * 0.9;
  const ry = Math.max(...cel.map((c) => Math.abs(c.y - CENTRO.y))) + S;
  const pts = Array.from({ length: 121 }, (_, k) => {
    const t = (2 * Math.PI * k) / 120;
    return { x: CENTRO.x + rx * Math.cos(t), y: CENTRO.y + ry * Math.sin(t) };
  });
  return pts;
}

export function desenhaColmeia(produtoId: string) {
  const temas = temasDoProduto(produtoId);
  const centrais = temas.filter((t) => t.central);
  const apoio = temas.filter((t) => !t.central);
  const tamanho = (ts: typeof temas) => ts.reduce((s, t) => s + t.ferramentas.length + 1, 0);

  // Parte esquerda (centrais) e direita (apoio), separadas pela posição no favo.
  const cel = favo(tamanho(temas)).sort((a, b) => a.x - b.x || a.y - b.y);
  const partes: Record<Lado, P[]> = {
    esq: cel.slice(0, tamanho(centrais)),
    dir: cel.slice(tamanho(centrais)),
  };

  const nos: NoCerebro[] = [];
  const arestas: Aresta[] = [];
  const rotulos: Rotulo[] = [];
  const silhuetas: Silhueta[] = [];
  const celulaDoTema = new Map<string, P[]>();

  for (const [lado, meus] of [
    ['esq', centrais],
    ['dir', apoio],
  ] as const) {
    // Faixas de cima para baixo dentro da parte.
    const ordem = [...partes[lado]].sort((a, b) => a.y - b.y || a.x - b.x);
    let i = 0;
    for (const t of meus) {
      const faixa = ordem.slice(i, i + t.ferramentas.length + 1);
      i += faixa.length;
      celulaDoTema.set(t.id, faixa);
      for (const c of faixa)
        silhuetas.push({
          d: hexagono(c),
          classe: `cerebro__favo cerebro__favo--${lado}`,
          tema: t.id,
        });

      // Núcleo: o alvéolo mais central da faixa.
      const cx = faixa.reduce((s, p) => s + p.x, 0) / faixa.length;
      const cy = faixa.reduce((s, p) => s + p.y, 0) / faixa.length;
      const h = faixa.reduce(
        (m, p, k) =>
          Math.hypot(p.x - cx, p.y - cy) < Math.hypot(faixa[m]!.x - cx, faixa[m]!.y - cy) ? k : m,
        0,
      );
      const hub: NoCerebro = { ...faixa[h]!, tema: t.id, lado, hub: true, nome: t.nome };
      nos.push(hub);

      // Ferramentas nos outros alvéolos, das mais perto do núcleo para as mais longe.
      const resto = faixa
        .filter((_, k) => k !== h)
        .sort(
          (a, b) => Math.hypot(a.x - hub.x, a.y - hub.y) - Math.hypot(b.x - hub.x, b.y - hub.y),
        );
      const ligados: P[] = [hub];
      t.ferramentas.forEach((fe, k) => {
        const c = resto[k]!;
        nos.push({
          ...c,
          tema: t.id,
          lado,
          hub: false,
          nome: fe.nome,
          tipo: fe.tipo,
          ...(fe.descricao ? { descricao: fe.descricao } : {}),
          ...(fe.conceito ? { conceito: fe.conceito } : {}),
        });
        // Liga ao vizinho já ligado mais perto do núcleo (segue a grade do favo).
        const pai =
          ligados
            .filter((o) => vizinhos(o, c))
            .sort(
              (a, b) => Math.hypot(a.x - hub.x, a.y - hub.y) - Math.hypot(b.x - hub.x, b.y - hub.y),
            )[0] ?? hub;
        ligados.push(c);
        arestas.push({
          d: lado === 'esq' ? circuito(pai, c) : curva(pai, c, k),
          tema: t.id,
          ponte: false,
          pulso: null,
        });
      });

      rotulos.push({
        tema: t.id,
        nome: t.nome,
        total: t.ferramentas.length,
        lado,
        cor: lado,
        x: hub.x,
        y: hub.y,
        guia: '',
      });
    }
  }

  // Pontes tracejadas entre temas vizinhos no favo (uma por par).
  const ids = temas.map((t) => t.id);
  ids.forEach((a, ia) =>
    ids.slice(ia + 1).forEach((b) => {
      const ca = celulaDoTema.get(a) ?? [];
      const cb = celulaDoTema.get(b) ?? [];
      let melhor: [P, P] | null = null;
      let dist = Infinity;
      for (const p of ca)
        for (const q of cb) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (vizinhos(p, q) && d < dist) [melhor, dist] = [[p, q], d];
        }
      if (melhor)
        arestas.push({
          d: `M${f(melhor[0].x)} ${f(melhor[0].y)}L${f(melhor[1].x)} ${f(melhor[1].y)}`,
          tema: null,
          ponte: true,
          pulso: null,
        });
    }),
  );

  // Sinais correndo pela rede: um em cada três ligações.
  arestas.forEach((a, k) => {
    if (k % 3 === 0) a.pulso = Number(((k * 0.61) % 5).toFixed(2));
  });

  const borda = contorno(cel);
  posicionaRotulos(rotulos, nos, () => borda);

  return {
    silhuetas,
    nos,
    arestas,
    rotulos,
    total: temas.reduce((s, t) => s + t.ferramentas.length, 0),
    temas: temas.length,
  };
}
