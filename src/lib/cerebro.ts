/**
 * Rede neural em forma de cérebro (D79): desenho gerado no build a partir dos temas e
 * ferramentas de um produto (src/data/ferramentas.ts). O cérebro é visto de cima, em duas metades,
 * como o símbolo da marca: à esquerda os temas centrais (ligações retas, de circuito), à direita os
 * de apoio (ligações curvas, orgânicas).
 *
 * Tudo é determinístico (semente fixa pelo id do produto): o mesmo build gera o mesmo desenho.
 */
import { temasDoProduto } from '../data/ferramentas';

export const W = 1000;
export const H = 640;
const MEIO = W / 2;
const VAO = 9; // meia largura da fissura entre as metades
const CY = 300;
const B = 262; // meia altura de cada metade
const A = 270; // largura de cada metade
const MARGEM = 24; // distância mínima dos nós até a borda

export type P = { x: number; y: number };
export type Lado = 'esq' | 'dir';

export type NoCerebro = P & {
  tema: string;
  lado: Lado;
  hub: boolean;
  nome: string;
  tipo?: string;
  descricao?: string;
  conceito?: string;
};

export type Aresta = {
  d: string;
  tema: string | null;
  ponte: boolean;
  pulso: number | null;
  /** Galho da árvore (D90): ligação grossa do tronco até o núcleo do tema. */
  galho?: boolean;
};

/** Formas de fundo do desenho (metades do cérebro; copa, tronco e raízes da árvore). */
export type Silhueta = { d: string; classe: string; tema?: string };

export type Rotulo = {
  tema: string;
  nome: string;
  total: number;
  /** De que lado do desenho fica o rótulo. */
  lado: Lado;
  /** Cor do tema: 'esq' = central, 'dir' = apoio. */
  cor: Lado;
  x: number;
  y: number;
  guia: string;
};

/** PRNG pequeno e determinístico (mulberry32). */
export function aleatorio(semente: string) {
  let s = 0;
  for (const c of semente) s = (Math.imul(s, 31) + c.charCodeAt(0)) | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Contorno de uma metade: borda reta na fissura e o lado de fora ondulado (os giros). */
function contorno(lado: Lado): P[] {
  const xi = lado === 'esq' ? MEIO - VAO : MEIO + VAO;
  const sinal = lado === 'esq' ? -1 : 1;
  const fase = lado === 'esq' ? 0.7 : 2.1;
  // Um laço fechado por metade: uma forma com lobos em toda a volta (os giros), cortada de leve
  // na fissura (máximo suave), o que deixa a borda de dentro reta e os cantos redondos.
  const cx = xi + sinal * A * 0.42;
  const rx = A * 0.6;
  const ry = 245;
  const pts: P[] = [];
  const M = 240;
  for (let i = 0; i < M; i++) {
    const t = -Math.PI / 2 + (2 * Math.PI * i) / M;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const giro = 1 + 0.075 * Math.abs(Math.sin(5 * t + fase)) + 0.018 * Math.sin(13 * t + fase);
    const ovo = 1 + 0.06 * s; // um pouco mais larga embaixo, como no símbolo
    const x = cx + sinal * rx * c * giro * ovo;
    const fora = sinal * (x - xi); // distância da fissura para fora
    const suave = (fora + Math.sqrt(fora * fora + 18 * 18)) / 2;
    pts.push({ x: xi + sinal * suave, y: CY + ry * s * giro });
  }
  pts.push(pts[0]!);
  return pts;
}

/** Caminho suave (Catmull-Rom → Bézier) pelo contorno, fechado pela fissura. */
export function caminho(pts: P[]): string {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0]!.x)} ${f(pts[0]!.y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[i + 2] ?? p2;
    d += `C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d + 'Z';
}

function dentro(p: P, poly: P[]): boolean {
  let in_ = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i]!;
    const b = poly[j]!;
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x)
      in_ = !in_;
  }
  return in_;
}

function distSeg(p: P, a: P, b: P) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}

function folgado(p: P, poly: P[]) {
  if (!dentro(p, poly)) return false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if (distSeg(p, poly[i]!, poly[j]!) < MARGEM) return false;
  return true;
}

export function area(poly: P[]) {
  let s = 0;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    s += (poly[j]!.x + poly[i]!.x) * (poly[j]!.y - poly[i]!.y);
  return Math.abs(s / 2);
}

/** N pontos bem espalhados dentro do contorno (repulsão simples a partir de pontos aleatórios). */
export function espalha(
  n: number,
  poly: P[],
  rnd: () => number,
  faixa = { cy: CY, y0: CY - B, y1: CY + B },
): P[] {
  const xs = poly.map((p) => p.x);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const centro = { x: (x0 + x1) / 2, y: faixa.cy };
  const pts: P[] = [];
  while (pts.length < n) {
    const p = { x: x0 + rnd() * (x1 - x0), y: faixa.y0 + rnd() * (faixa.y1 - faixa.y0) };
    if (folgado(p, poly)) pts.push(p);
  }
  const D = Math.sqrt(area(poly) / n) * 0.98;
  for (let it = 0; it < 360; it++) {
    for (let i = 0; i < n; i++) {
      let fx = 0;
      let fy = 0;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const dx = pts[i]!.x - pts[j]!.x;
        const dy = pts[i]!.y - pts[j]!.y;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d < D) {
          fx += (dx / d) * (D - d) * 0.25;
          fy += (dy / d) * (D - d) * 0.25;
        }
      }
      const novo = { x: pts[i]!.x + fx, y: pts[i]!.y + fy };
      if (folgado(novo, poly)) pts[i] = novo;
      else {
        // Volta um pouco para o centro da metade.
        const p = pts[i]!;
        let q = { x: p.x + (centro.x - p.x) * 0.04, y: p.y + (centro.y - p.y) * 0.04 };
        for (let k = 0; k < 20 && !folgado(q, poly); k++)
          q = { x: q.x + (centro.x - q.x) * 0.1, y: q.y + (centro.y - q.y) * 0.1 };
        pts[i] = q;
      }
    }
  }
  return pts;
}

/** Ligação reta em 0° e 45°, como trilha de circuito impresso. */
export function circuito(a: P, b: P) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const f = (n: number) => n.toFixed(1);
  if (Math.abs(dx) > Math.abs(dy))
    return `M${f(a.x)} ${f(a.y)}L${f(a.x + Math.sign(dx) * (Math.abs(dx) - Math.abs(dy)))} ${f(a.y)}L${f(b.x)} ${f(b.y)}`;
  return `M${f(a.x)} ${f(a.y)}L${f(a.x)} ${f(a.y + Math.sign(dy) * (Math.abs(dy) - Math.abs(dx)))}L${f(b.x)} ${f(b.y)}`;
}

/** Ligação curva, orgânica. */
export function curva(a: P, b: P, k: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const s = k % 2 ? 0.22 : -0.22;
  const f = (n: number) => n.toFixed(1);
  return `M${f(a.x)} ${f(a.y)}Q${f(mx - dy * s)} ${f(my + dx * s)} ${f(b.x)} ${f(b.y)}`;
}

/** Ponte entre as metades, curvando pela fissura (o corpo caloso). */
function ponte(a: P, b: P) {
  const f = (n: number) => n.toFixed(1);
  return `M${f(a.x)} ${f(a.y)}C${f(a.x + (MEIO - a.x) * 0.75)} ${f(a.y)} ${f(b.x + (MEIO - b.x) * 0.75)} ${f(b.y)} ${f(b.x)} ${f(b.y)}`;
}

/** x do contorno na altura y, do lado de fora. */
export function bordaNaAltura(poly: P[], y: number, lado: Lado) {
  let melhor = lado === 'esq' ? MEIO : MEIO;
  for (let i = 0; i < poly.length - 1; i++) {
    const a = poly[i]!;
    const b = poly[i + 1]!;
    if ((a.y - y) * (b.y - y) <= 0 && a.y !== b.y) {
      const x = a.x + ((y - a.y) * (b.x - a.x)) / (b.y - a.y);
      melhor = lado === 'esq' ? Math.min(melhor, x) : Math.max(melhor, x);
    }
  }
  return melhor;
}

/** Quebra o rótulo em linhas de até `max` caracteres. */
export function linhas(texto: string, max = 15): string[] {
  const out: string[] = [];
  for (const p of texto.split(' ')) {
    const ult = out.at(-1);
    if (ult !== undefined && (ult + ' ' + p).length <= max) out[out.length - 1] = `${ult} ${p}`;
    else out.push(p);
  }
  return out;
}

/** Altura de um rótulo: as linhas do nome mais a da contagem, 19 unidades cada. */
const alturaDe = (r: Rotulo) => (linhas(r.nome).length + 1) * 19;

/**
 * Rótulos fora do desenho, nas margens (x = 182 e W − 182), sem encavalar (folga de 46 unidades
 * entre centros, ou mais se os rótulos forem altos), cada um com uma guia tracejada do núcleo
 * até ele.
 */
export function posicionaRotulos(rotulos: Rotulo[], nos: NoCerebro[], borda: (lado: Lado) => P[]) {
  for (const lado of ['esq', 'dir'] as const) {
    const meus = rotulos.filter((r) => r.lado === lado).sort((a, b) => a.y - b.y);
    const folga = (a: Rotulo, b: Rotulo) => Math.max(46, (alturaDe(a) + alturaDe(b)) / 2 + 10);
    meus.forEach((r, k) => {
      const ant = meus[k - 1];
      r.y = Math.max(r.y, 28, ant ? ant.y + folga(ant, r) : 0);
    });
    for (let k = meus.length - 1; k >= 0; k--) {
      const prox = meus[k + 1];
      meus[k]!.y = Math.min(meus[k]!.y, H - 70, prox ? prox.y - folga(meus[k]!, prox) : H);
    }
    for (const r of meus) {
      const hub = nos.find((n) => n.hub && n.tema === r.tema)!;
      const x = bordaNaAltura(borda(lado), hub.y, lado);
      const fora = lado === 'esq' ? x - 10 : x + 10;
      const ponta = lado === 'esq' ? 182 : W - 182;
      r.x = ponta + (lado === 'esq' ? -8 : 8);
      r.guia = `M${hub.x.toFixed(1)} ${hub.y.toFixed(1)}H${fora.toFixed(1)}L${ponta} ${r.y.toFixed(1)}`;
    }
  }
}

export function desenhaCerebro(produtoId: string) {
  const rnd = aleatorio(produtoId);
  const temas = temasDoProduto(produtoId);
  const nos: NoCerebro[] = [];
  const arestas: Aresta[] = [];
  const rotulos: Rotulo[] = [];
  const contornos = { esq: contorno('esq'), dir: contorno('dir') };

  for (const lado of ['esq', 'dir'] as const) {
    const meus = temas.filter((t) => t.central === (lado === 'esq'));
    if (meus.length === 0) continue;
    const poly = contornos[lado];
    const n = meus.reduce((s, t) => s + t.ferramentas.length + 1, 0);
    const pts = espalha(n, poly, rnd).sort((a, b) => a.y - b.y);
    const D = Math.sqrt(area(poly) / n);

    // Cada tema ganha uma faixa (de cima para baixo); o nó mais central da faixa é o do tema.
    let i = 0;
    const hubs: NoCerebro[] = [];
    const doLado: NoCerebro[] = [];
    for (const t of meus) {
      const faixa = pts.slice(i, i + t.ferramentas.length + 1);
      i += faixa.length;
      const cx = faixa.reduce((s, p) => s + p.x, 0) / faixa.length;
      const cy = faixa.reduce((s, p) => s + p.y, 0) / faixa.length;
      const h = faixa.reduce(
        (m, p, k) =>
          Math.hypot(p.x - cx, p.y - cy) < Math.hypot(faixa[m]!.x - cx, faixa[m]!.y - cy) ? k : m,
        0,
      );
      const hub: NoCerebro = { ...faixa[h]!, tema: t.id, lado, hub: true, nome: t.nome };
      hubs.push(hub);
      nos.push(hub);
      doLado.push(hub);
      const resto = faixa.filter((_, k) => k !== h).sort((a, b) => a.x - b.x);
      t.ferramentas.forEach((f, k) => {
        const no: NoCerebro = {
          ...resto[k]!,
          tema: t.id,
          lado,
          hub: false,
          nome: f.nome,
          tipo: f.tipo,
          ...(f.descricao ? { descricao: f.descricao } : {}),
          ...(f.conceito ? { conceito: f.conceito } : {}),
        };
        nos.push(no);
        doLado.push(no);
        arestas.push({
          d: lado === 'esq' ? circuito(hub, no) : curva(hub, no, k),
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

    // Malha: cada ferramenta liga ao vizinho mais perto que não seja o próprio tema.
    const ligado = new Set<string>();
    doLado
      .filter((no) => !no.hub)
      .forEach((no, k) => {
        const viz = doLado
          .filter((o) => o !== no && !(o.hub && o.tema === no.tema))
          .map((o) => ({ o, d: Math.hypot(o.x - no.x, o.y - no.y) }))
          .sort((a, b) => a.d - b.d)[0];
        if (!viz || viz.d > D * 1.6) return;
        const chave = [no.nome, viz.o.nome].sort().join('|');
        if (ligado.has(chave)) return;
        ligado.add(chave);
        arestas.push({
          d: lado === 'esq' ? circuito(no, viz.o) : curva(no, viz.o, k + 1),
          tema: viz.o.tema === no.tema ? no.tema : null,
          ponte: false,
          pulso: null,
        });
      });

    // Os temas do mesmo lado ligados em cadeia.
    hubs.slice(1).forEach((h, k) =>
      arestas.push({
        d: lado === 'esq' ? circuito(hubs[k]!, h) : curva(hubs[k]!, h, k),
        tema: null,
        ponte: true,
        pulso: null,
      }),
    );
  }

  // Pontes entre as metades: cada tema liga ao tema mais perto do outro lado.
  const esq = nos.filter((n) => n.hub && n.lado === 'esq');
  const dir = nos.filter((n) => n.hub && n.lado === 'dir');
  const pontes = new Set<string>();
  for (const [de, para] of [
    [esq, dir],
    [dir, esq],
  ] as const) {
    for (const h of de) {
      const alvo = [...para].sort(
        (a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y),
      )[0];
      if (!alvo) continue;
      const chave = [h.tema, alvo.tema].sort().join('|');
      if (pontes.has(chave)) continue;
      pontes.add(chave);
      arestas.push({ d: ponte(h, alvo), tema: null, ponte: true, pulso: null });
    }
  }

  // Sinais correndo pela rede: um em cada três ligações, em tempos diferentes.
  arestas.forEach((a, k) => {
    if (k % 3 === 0) a.pulso = Number(((k * 0.61) % 5).toFixed(2));
  });

  posicionaRotulos(rotulos, nos, (lado) => contornos[lado]);

  const silhuetas: Silhueta[] = [
    { d: caminho(contornos.esq), classe: 'cerebro__metade cerebro__metade--esq' },
    { d: caminho(contornos.dir), classe: 'cerebro__metade cerebro__metade--dir' },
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
