/**
 * Architecture diagram builder for faenx.github.io.
 *
 * Writes a static SVG from a declarative spec. Every rule that can be
 * enforced structurally is enforced here: one-way arrows that must carry
 * a label, a legend built from the encodings the diagram actually uses,
 * text that only sits on opaque shapes, palette colors only.
 * `diagrams/check_arch.py` re-checks the output independently (contrast,
 * containment, overlaps, minimum sizes, line routing).
 *
 * API
 *   const d = new Diagram({ id, title, desc });  desc = one sentence for <desc>
 *   d.node({ id, kind, x, y, w, title, sub? });  returns the node; `h` follows from the text
 *   d.boundary({ id, x, y, w, h, label, labelAt? }); dashed boundary; place its nodes inside.
 *                                                labelAt moves its label along the top edge (default 14px)
 *   d.edge({ from: [id, side], to: [id, side], label, style, exit?, approach? });
 *   d.render() -> svg string
 *   grid(cols, gap) -> { x(i), w(span) }         column positions on the 880px canvas
 *
 *   kind:  service | tenant | infra | external | person | store
 *   side:  left | right | top | bottom           where the arrow leaves or enters a node
 *   style: sync (request that waits for its reply) | event (asynchronous signal)
 *          | dep (one thing depends on or is hosted by another)
 *          | flow (the next step, or data moving to the next stage; dashed)
 *   exit / approach: straight run leaving the first node / entering the last, default 28px
 *
 * Layout: the canvas is 880 wide with a 24px margin. x, y and w are absolute
 * pixels. Canvas height follows from the content plus the legend. Text is
 * the system sans stack; the SVG loads no font and no external resource.
 *
 * Encoding, identical in every diagram so the legend means the same thing
 * across the set:
 *   service  platform component       tenant  a tenant's workload
 *   infra   shared infrastructure    external  a system outside the boundary
 *   person  a person                 store   persisted data
 *   sync    ochre, filled head     event  green, open head
 *   dep      grey, open head        flow   ochre dashed, filled head
 *   boundary dashed and labeled
 */
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
export const PALETTE = JSON.parse(fs.readFileSync(path.join(here, 'palette.json'), 'utf8'));

export const WIDTH = 880;
const MARGIN = 24;
const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const CHARS_PER_EM = 0.62; // average glyph width used to size the shapes that carry text; matches check_arch.py, which measures on its own
const WRAP_CHARS_PER_EM = 0.6; // average glyph width used to decide where a line breaks (real text is narrower than the shape estimate)

export const SIZES = { title: 18, nodeTitle: 16, nodeSub: 14, label: 14, legend: 14 };

const KIND_LABELS = {
  service: 'platform component',
  tenant: 'tenant workload',
  infra: 'shared infrastructure',
  external: 'outside system',
  person: 'person',
  store: 'stored data',
} as const;
const KIND_ORDER: Kind[] = ['service', 'tenant', 'infra', 'external', 'person', 'store'];
const STYLE_LABELS = { sync: 'request, waits for its reply', event: 'asynchronous event', dep: 'depends on or is hosted by', flow: 'step or data flow, in order' } as const;
const NORMAL: Record<Side, [number, number]> = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };

type Pt = { x: number; y: number };
type Side = 'left' | 'right' | 'top' | 'bottom';
type Kind = keyof typeof KIND_LABELS;
type Style = keyof typeof STYLE_LABELS;
type Box = { x: number; y: number; w: number; h: number };
export type Node = { id: string; kind: Kind; x: number; y: number; w: number; h: number; title: string; sub?: string; titleLines: string[]; subLines: string[] };
type Edge = { from: [string, Side]; to: [string, Side]; label: string; style: Style; exit?: number; approach?: number };

const esc = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] as string);
const r = (n: number) => Math.round(n * 100) / 100;
const textWidth = (s: string, size: number) => s.length * size * CHARS_PER_EM;
const sign = (n: number) => (n > 0 ? 1 : n < 0 ? -1 : 0);

function wrap(text: string, maxWidth: number, size: number): string[] {
  const maxChars = Math.floor(maxWidth / (size * WRAP_CHARS_PER_EM));
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if (word.length > maxChars) throw new Error(`the word "${word}" does not fit on one line`);
    if (line && line.length + 1 + word.length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const grid = (cols: number, gap: number) => {
  const colW = (WIDTH - MARGIN * 2 - (cols - 1) * gap) / cols;
  return {
    x: (i: number) => MARGIN + i * (colW + gap),
    w: (span = 1) => span * colW + (span - 1) * gap,
  };
};

export class Diagram {
  readonly id: string;
  private readonly title: string;
  private readonly desc: string;
  private readonly nodes: Node[] = [];
  private readonly boundaries: { id: string; label: string; labelAt: number; box: Box }[] = [];
  private readonly edges: Edge[] = [];
  private out: string[] = [];

  constructor(opts: { id: string; title: string; desc: string }) {
    if (!/^[a-z0-9-]+$/.test(opts.id)) throw new Error('id must be kebab-case');
    if (!opts.title?.trim() || !opts.desc?.trim()) throw new Error(`${opts.id}: title and desc are required`);
    this.id = opts.id;
    this.title = opts.title.trim();
    this.desc = opts.desc.trim();
  }

  node(o: { id: string; kind: Kind; x: number; y: number; w: number; title: string; sub?: string }): Node {
    this.unique(o.id);
    if (!(o.kind in KIND_LABELS)) throw new Error(`${this.id}: unknown kind "${o.kind}"`);
    if (!o.title?.trim()) throw new Error(`${this.id}: node ${o.id} needs a title`);
    const titleLines = wrap(o.title, o.w - 24, SIZES.nodeTitle);
    const subLines = o.sub ? wrap(o.sub, o.w - 24, SIZES.nodeSub) : [];
    const h = 12 + titleLines.length * 22 + (subLines.length ? 4 + subLines.length * 19 : 0) + 12;
    const node = { ...o, h, titleLines, subLines };
    this.nodes.push(node);
    return node;
  }

  boundary(o: { id: string; x: number; y: number; w: number; h: number; label: string; labelAt?: number }) {
    this.unique(o.id);
    if (!o.label?.trim()) throw new Error(`${this.id}: boundary ${o.id} needs a label`);
    this.boundaries.push({ id: o.id, label: o.label.trim(), labelAt: o.labelAt ?? 14, box: { x: o.x, y: o.y, w: o.w, h: o.h } });
  }

  edge(o: Edge) {
    const a = this.find(o.from[0]);
    const b = this.find(o.to[0]);
    if (!a || !b) throw new Error(`${this.id}: edge names a missing node (${o.from[0]} or ${o.to[0]})`);
    if (o.from[0] === o.to[0]) throw new Error(`${this.id}: an edge cannot leave and enter the same node`);
    if (!(o.style in STYLE_LABELS)) throw new Error(`${this.id}: style must be sync or event`);
    if (!o.label?.trim()) throw new Error(`${this.id}: the edge ${o.from[0]} -> ${o.to[0]} needs a label`);
    this.edges.push(o);
  }

  private unique(id: string) {
    if (this.find(id) || this.boundaries.some((b) => b.id === id)) throw new Error(`${this.id}: duplicate id "${id}"`);
  }

  private find(id: string) {
    return this.nodes.find((n) => n.id === id) ?? null;
  }

  private anchor(n: Node, side: Side): Pt {
    switch (side) {
      case 'left': return { x: n.x, y: n.y + n.h / 2 };
      case 'right': return { x: n.x + n.w, y: n.y + n.h / 2 };
      case 'top': return { x: n.x + n.w / 2, y: n.y };
      default: return { x: n.x + n.w / 2, y: n.y + n.h };
    }
  }

  /** Orthogonal route between the two anchors. Throws when the sides cannot produce a clean route. */
  private route(e: Edge): Pt[] {
    const a = this.anchor(this.find(e.from[0])!, e.from[1]);
    const b = this.anchor(this.find(e.to[0])!, e.to[1]);
    const exit = e.exit ?? 28;
    const approach = e.approach ?? 28;
    const [ax, ay] = NORMAL[e.from[1]];
    const [bx, by] = NORMAL[e.to[1]];
    const ahead = (d: number, dir: number) => (Math.abs(d) <= 1 ? true : sign(d) === dir);
    const backwards = () => new Error(`${this.id}: the edge "${e.label}" would leave one node and pass through the other; swap the sides or move the nodes`);

    if (ay === 0 && by === 0) {
      // leaves and enters sideways
      if (ax === bx) {
        const x = ax > 0 ? Math.max(a.x, b.x) + exit : Math.min(a.x, b.x) - exit;
        return [a, { x, y: a.y }, { x, y: b.y }, b];
      }
      if (!ahead(b.x - a.x, ax)) throw backwards();
      if (Math.abs(a.y - b.y) <= 1) return [a, b];
      const x = b.x + bx * approach; // jog close to the entering node, so the long run can carry the label
      return [a, { x, y: a.y }, { x, y: b.y }, b];
    }
    if (ax === 0 && bx === 0) {
      // leaves and enters top to bottom
      if (ay === by) {
        const y = ay > 0 ? Math.max(a.y, b.y) + exit : Math.min(a.y, b.y) - exit;
        return [a, { x: a.x, y }, { x: b.x, y }, b];
      }
      if (!ahead(b.y - a.y, ay)) throw backwards();
      if (Math.abs(a.x - b.x) <= 1) return [a, b];
      const y = (a.y + b.y) / 2; // the long sideways run in the middle carries the label
      return [a, { x: a.x, y }, { x: b.x, y }, b];
    }
    // one sideways end, one top-to-bottom end
    if (ay === 0) {
      const x = a.x + ax * exit;
      const y = b.y + by * approach;
      return [a, { x, y: a.y }, { x, y }, { x: b.x, y }, b];
    }
    const y = a.y + ay * exit;
    const x = b.x + bx * approach;
    return [a, { x: a.x, y }, { x, y }, { x, y: b.y }, b];
  }

  private pill(cx: number, cy: number, label: string, weight: number, cls: string): Box {
    const w = Math.ceil(textWidth(label, SIZES.label) + 18);
    const h = SIZES.label + 12;
    const id = `p-${this.out.length}`;
    this.out.push(`<rect id="${id}" class="a-pill ${cls}" x="${r(cx - w / 2)}" y="${r(cy - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" fill="${PALETTE.pill}"/>`);
    this.out.push(
      `<text class="a-text ${cls}-text" data-on="${id}" x="${r(cx)}" y="${r(cy + SIZES.label * 0.36)}" font-size="${SIZES.label}" font-weight="${weight}" fill="${PALETTE.ink}" text-anchor="middle">${esc(label)}</text>`,
    );
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }

  private lines(on: string, x: number, y: number, size: number, fill: string, weight: number, rows: string[], leading: number, cls: string) {
    rows.forEach((row, i) => {
      this.out.push(
        `<text class="a-text ${cls}" data-on="${on}" x="${r(x)}" y="${r(y + i * leading)}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(row)}</text>`,
      );
    });
  }

  private legend(entries: { kind?: Kind; style?: Style; boundary?: boolean }[], top: number): number {
    // Lay the entries into rows first, then draw one panel under all of them.
    const rows: { x: number; y: number; entry: (xx: number, y: number) => string; label: string }[][] = [];
    let x = MARGIN + 12;
    let row: (typeof rows)[number] = [];
    for (const en of entries) {
      const draw = (xx: number, y: number) => {
        const yy = y - SIZES.legend * 0.78;
        if (en.kind) {
          return `<rect x="${xx}" y="${yy - 2}" width="22" height="14" rx="4" fill="${PALETTE.surfaces[en.kind]}" stroke="${PALETTE.border}" stroke-width="1.25"/>`;
        }
        if (en.boundary) {
          return `<rect x="${xx}" y="${yy}" width="22" height="12" rx="4" fill="none" stroke="${PALETTE.lines.boundary}" stroke-width="1.5" stroke-dasharray="8 6"/>`;
        }
        const s = en.style!;
        return `<path d="M ${xx} ${yy + 6} L ${xx + 22} ${yy + 6}" fill="none" stroke="${PALETTE.lines[s]}" stroke-width="2"${s === 'flow' ? ' stroke-dasharray="7 5"' : ''} marker-end="url(#arrow-${s})"/>`;
      };
      const label = en.kind ? KIND_LABELS[en.kind] : en.boundary ? 'boundary' : STYLE_LABELS[en.style!];
      const w = 34 + textWidth(label, SIZES.legend);
      if (row.length && x + w > WIDTH - MARGIN - 12) {
        rows.push(row);
        row = [];
        x = MARGIN + 12;
      }
      row.push({ x, y: 0, entry: draw, label });
      x += w + 24;
    }
    rows.push(row);
    const panelH = rows.length * 28 + 12;
    this.out.push(`<rect id="legend" class="a-pill legend-panel" x="${MARGIN - 8}" y="${top}" width="${WIDTH - MARGIN * 2 + 16}" height="${panelH}" rx="10" fill="${PALETTE.pill}"/>`);
    rows.forEach((rw, i) => {
      const y = top + 22 + i * 28;
      for (const en of rw) {
        this.out.push(`<g class="a-legend">${en.entry(en.x, y)}</g>`);
        this.lines('legend', en.x + 32, y, SIZES.legend, PALETTE.ink, 400, [en.label], 0, 'a-legend-text');
      }
    });
    return top + panelH;
  }

  render(): string {
    this.out = [];
    const fail = (m: string) => new Error(`${this.id}: ${m}`);
    if (this.nodes.length < 3) throw fail('an architecture diagram shows at least three nodes');
    if (!this.edges.length) throw fail('an architecture diagram shows how the parts interact; add edges');
    const title = { x: MARGIN, y: MARGIN, w: Math.ceil(textWidth(this.title, SIZES.title) + 24), h: SIZES.title + 14 };
    if (title.w > WIDTH - MARGIN * 2) throw fail('the title is too long for the canvas');
    this.out.push(`<rect id="title" class="a-pill title-pill" x="${title.x}" y="${title.y}" width="${title.w}" height="${title.h}" rx="8" fill="${PALETTE.pill}"/>`);
    this.lines('title', title.x + 12, title.y + 12 + SIZES.title * 0.72, SIZES.title, PALETTE.ink, 700, [this.title], 0, 'a-title');

    let maxY = title.y + title.h + 28;
    for (const b of this.boundaries) {
      const { x, y, w, h } = b.box;
      this.out.push(`<rect id="b-${b.id}" class="a-boundary" x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${PALETTE.lines.boundary}" stroke-width="1.5" stroke-dasharray="8 6"/>`);
      this.pill(x + b.labelAt + textWidth(b.label, SIZES.label) / 2 + 9, y, b.label, 700, 'a-boundary-label');
      maxY = Math.max(maxY, y + h);
    }

    for (const e of this.edges) {
      const pts = this.route(e);
      const color = PALETTE.lines[e.style];
      const d = 'M ' + pts.map((p) => `${r(p.x)} ${r(p.y)}`).join(' L ');
      this.out.push(`<path class="a-edge a-${e.style}" data-from="${e.from[0]}" data-to="${e.to[0]}" d="${d}" fill="none" stroke="${color}" stroke-width="2"${e.style === 'flow' ? ' stroke-dasharray="7 5"' : ''} marker-end="url(#arrow-${e.style})"/>`);
      // The label goes on the longest straight run that has room for it.
      const need = textWidth(e.label, SIZES.label) + 24; // the label box is textWidth + 18; the rest is breathing room
      const runs = pts.slice(1).map((p, i) => ({ i, len: Math.abs(p.x - pts[i].x) + Math.abs(p.y - pts[i].y) })).sort((s, t) => t.len - s.len);
      if (runs[0].len < need) throw fail(`no straight run is long enough for the label "${e.label}" (${Math.ceil(need)}px needed, ${Math.ceil(runs[0].len)}px available); move the nodes apart or shorten the label`);
      const run = runs.find((s) => s.len >= need)!;
      const p1 = pts[run.i];
      const p2 = pts[run.i + 1];
      this.pill((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, e.label.trim(), 400, 'a-edge-label');
      for (const p of pts) maxY = Math.max(maxY, p.y);
    }

    for (const n of this.nodes) {
      if (n.x < MARGIN || n.x + n.w > WIDTH - MARGIN) throw fail(`node ${n.id} is outside the canvas margins`);
      this.out.push(`<rect id="n-${n.id}" class="a-node" data-kind="${n.kind}" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" fill="${PALETTE.surfaces[n.kind]}" stroke="${PALETTE.border}" stroke-width="1.25"/>`);
      const y = n.y + 12 + SIZES.nodeTitle * 0.78;
      this.lines(`n-${n.id}`, n.x + 12, y, SIZES.nodeTitle, PALETTE.ink, 700, n.titleLines, 22, 'a-node-title');
      if (n.subLines.length) {
        this.lines(`n-${n.id}`, n.x + 12, y + n.titleLines.length * 22 + 4, SIZES.nodeSub, PALETTE.inkMuted, 400, n.subLines, 19, 'a-node-sub');
      }
      maxY = Math.max(maxY, n.y + n.h);
    }

    const entries: { kind?: Kind; style?: Style; boundary?: boolean }[] = [];
    for (const k of KIND_ORDER) if (this.nodes.some((n) => n.kind === k)) entries.push({ kind: k });
    if (this.boundaries.length) entries.push({ boundary: true });
    for (const s of ['sync', 'event', 'dep', 'flow'] as Style[]) if (this.edges.some((e) => e.style === s)) entries.push({ style: s });
    const bottom = this.legend(entries, maxY + 28);

    const markers = (['sync', 'event', 'dep', 'flow'] as Style[])
      .map(
        (s) =>
          `<marker id="arrow-${s}" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M 1 1 L 11 6 L 1 11${s === 'sync' ? ' Z' : ''}" fill="${s === 'sync' || s === 'flow' ? PALETTE.lines.sync : 'none'}" stroke="${PALETTE.lines[s]}" stroke-width="1.6" stroke-linejoin="round"/></marker>`,
      )
      .join('');
    const height = Math.ceil(bottom + 24);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" class="arch-diagram" viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" role="img" aria-labelledby="d-title d-desc" font-family='${FONT}'>\n` +
      `<title id="d-title">${esc(this.title)}</title>\n<desc id="d-desc">${esc(this.desc)}</desc>\n<defs>${markers}</defs>\n` +
      this.out.join('\n') +
      '\n</svg>\n'
    );
  }
}
