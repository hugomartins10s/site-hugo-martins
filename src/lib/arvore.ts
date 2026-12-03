/**
 * Rede neural em forma de árvore (D90): o mesmo esquema do cérebro (D79), com as ferramentas de
 * um produto como neurônios e cada tema como um núcleo, mas desenhado como uma árvore. Um tronco
 * com raízes sobe até a copa; de cima do tronco sai um galho até o núcleo de cada tema, e as
 * ferramentas do tema se espalham em volta dele, num setor da copa. Como no cérebro, os temas
 * centrais ficam na metade esquerda e os de apoio na direita, cada lado de cima para baixo, com
 * ligações retas de circuito nos centrais e curvas nos de apoio.
 *
 * Tudo é determinístico (semente fixa pelo id do produto): o mesmo build gera o mesmo desenho.
 */
import { temasDoProduto } from '../data/ferramentas';
import {
  aleatorio,
  area,
  caminho,
  circuito,
  curva,
  espalha,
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
const COPA = { cx: MEIO, cy: 250, rx: 262, ry: 200 };
/** De onde os galhos saem: o alto do tronco, logo abaixo da copa. */
const PE = { x: MEIO, y: 468 };
const CHAO = 628;

/** Copa: uma nuvem de lobos em toda a volta, um pouco achatada embaixo. */
function copa(): P[] {
  const pts: P[] = [];
  const M = 260;
  for (let i = 0; i < M; i++) {
    const t = -Math.PI / 2 + (2 * Math.PI * i) / M;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const lobo = 1 + 0.085 * Math.abs(Math.sin(4.5 * t + 0.3)) + 0.016 * Math.sin(11 * t + 1.1);
    const base = s > 0 ? 1 - 0.12 * s * s : 1; // embaixo mais reta, onde o tronco entra
    pts.push({ x: COPA.cx + COPA.rx * c * lobo, y: COPA.cy + COPA.ry * s * lobo * base });
  }
  pts.push(pts[0]!);
  return pts;
}

/** Tronco cheio, mais largo no chão, que se abre nas raízes. */
function tronco(): string {
  const f = (n: number) => n.toFixed(1);
  const topo = PE.y - 24;
  return [
    `M${f(MEIO - 7)} ${f(topo)}`,
    `C${f(MEIO - 8)} ${f(topo + 70)} ${f(MEIO - 12)} ${f(CHAO - 60)} ${f(MEIO - 26)} ${f(CHAO - 6)}`,
    `Q${f(MEIO - 44)} ${f(CHAO + 2)} ${f(MEIO - 62)} ${f(CHAO + 4)}`,
    `L${f(MEIO + 62)} ${f(CHAO + 4)}`,
    `Q${f(MEIO + 44)} ${f(CHAO + 2)} ${f(MEIO + 26)} ${f(CHAO - 6)}`,
    `C${f(MEIO + 12)} ${f(CHAO - 60)} ${f(MEIO + 8)} ${f(topo + 70)} ${f(MEIO + 7)} ${f(topo)}`,
    'Z',
  ].join('');
}

/** Raízes finas, saindo da base do tronco para os lados. */
function raizes(): string {
  const f = (n: number) => n.toFixed(1);
  const y = CHAO - 4;
  return [
    [-1, 150, 18],
    [-1, 96, 26],
    [1, 104, 24],
    [1, 160, 14],
  ]
    .map(
      ([lado, longe, fundo]) =>
        `M${f(MEIO + lado! * 20)} ${f(y)}Q${f(MEIO + lado! * longe! * 0.55)} ${f(y + fundo! * 0.4)} ${f(MEIO + lado! * longe!)} ${f(y + fundo!)}`,
    )
    .join('');
}

/** Galho do alto do tronco até o núcleo: sobe reto e abre para o lado do tema. */
function galho(h: P): string {
  const f = (n: number) => n.toFixed(1);
  const sobe = PE.y - h.y;
  return `M${f(PE.x)} ${f(PE.y)}C${f(PE.x)} ${f(PE.y - sobe * 0.55)} ${f(h.x - (h.x - PE.x) * 0.45)} ${f(h.y + sobe * 0.22)} ${f(h.x)} ${f(h.y)}`;
}

export function desenhaArvore(produtoId: string) {
  const rnd = aleatorio(`${produtoId}-arvore`);
  // Centrais primeiro (à esquerda), depois os de apoio (à direita).
  const temas = [
    ...temasDoProduto(produtoId).filter((t) => t.central),
    ...temasDoProduto(produtoId).filter((t) => !t.central),
  ];
  const nos: NoCerebro[] = [];
  const arestas: Aresta[] = [];
  const rotulos: Rotulo[] = [];
  const poly = copa();

  const n = temas.reduce((s, t) => s + t.ferramentas.length + 1, 0);
  const faixa = { cy: COPA.cy, y0: COPA.cy - COPA.ry * 1.1, y1: COPA.cy + COPA.ry * 1.1 };
  const angulo = (p: P) => Math.atan2(p.y - PE.y, p.x - PE.x);
  const D = Math.sqrt(area(poly) / n);
  // Como no cérebro: os temas centrais na metade esquerda da copa e os de apoio na direita.
  // Em cada metade, cada tema ganha uma faixa, de cima para baixo, na ordem da lista: assim os
  // rótulos de fora ficam na ordem do passeio (D90).
  const metade = (lado: Lado) =>
    poly.filter((p) => (lado === 'esq' ? p.x < MEIO - 6 : p.x > MEIO + 6));
  const pontosDo = (lado: Lado) => {
    const meus = temas.filter((t) => t.central === (lado === 'esq'));
    const total = meus.reduce((s, t) => s + t.ferramentas.length + 1, 0);
    if (total === 0) return [];
    return espalha(total, metade(lado), rnd, faixa).sort((a, b) => a.y - b.y);
  };
  const pts = { esq: pontosDo('esq'), dir: pontosDo('dir') };
  const usados = { esq: 0, dir: 0 };

  for (const t of temas) {
    const lado: Lado = t.central ? 'esq' : 'dir';
    const setor = pts[lado].slice(usados[lado], usados[lado] + t.ferramentas.length + 1);
    usados[lado] += setor.length;
    const cx = setor.reduce((s, p) => s + p.x, 0) / setor.length;
    const cy = setor.reduce((s, p) => s + p.y, 0) / setor.length;
    const h = setor.reduce(
      (m, p, k) =>
        Math.hypot(p.x - cx, p.y - cy) < Math.hypot(setor[m]!.x - cx, setor[m]!.y - cy) ? k : m,
      0,
    );
    const hub: NoCerebro = { ...setor[h]!, tema: t.id, lado, hub: true, nome: t.nome };
    nos.push(hub);
    arestas.push({ d: galho(hub), tema: t.id, ponte: false, pulso: null, galho: true });
    const resto = setor.filter((_, k) => k !== h).sort((a, b) => angulo(a) - angulo(b));
    t.ferramentas.forEach((fe, k) => {
      const no: NoCerebro = {
        ...resto[k]!,
        tema: t.id,
        lado,
        hub: false,
        nome: fe.nome,
        tipo: fe.tipo,
        ...(fe.descricao ? { descricao: fe.descricao } : {}),
        ...(fe.conceito ? { conceito: fe.conceito } : {}),
      };
      nos.push(no);
      arestas.push({
        d: t.central ? circuito(hub, no) : curva(hub, no, k),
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

  // Malha: cada ferramenta liga à vizinha mais perto que não seja o próprio núcleo.
  const ligado = new Set<string>();
  nos
    .filter((no) => !no.hub)
    .forEach((no, k) => {
      const viz = nos
        .filter((o) => o !== no && !(o.hub && o.tema === no.tema))
        .map((o) => ({ o, d: Math.hypot(o.x - no.x, o.y - no.y) }))
        .sort((a, b) => a.d - b.d)[0];
      if (!viz || viz.d > D * 1.6) return;
      const chave = [no.nome, viz.o.nome].sort().join('|');
      if (ligado.has(chave)) return;
      ligado.add(chave);
      arestas.push({
        d: no.lado === 'esq' ? circuito(no, viz.o) : curva(no, viz.o, k + 1),
        tema: viz.o.tema === no.tema ? no.tema : null,
        ponte: false,
        pulso: null,
      });
    });

  // Sinais: um subindo por cada galho e um em cada três das outras ligações.
  arestas.forEach((a, k) => {
    if (a.galho || k % 3 === 0) a.pulso = Number(((k * 0.61) % 5).toFixed(2));
  });

  posicionaRotulos(rotulos, nos, () => poly);

  const silhuetas: Silhueta[] = [
    { d: caminho(poly), classe: 'cerebro__copa' },
    { d: raizes(), classe: 'cerebro__raiz' },
    { d: tronco(), classe: 'cerebro__tronco' },
  ];
  return {
    silhuetas,
    nos,
    arestas,
    rotulos,
    total: temas.reduce((s, t) => s + t.ferramentas.length, 0),
    temas: temas.length,
  };
}
