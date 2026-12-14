// Generador procedural de copos de nieve con simetría hexagonal.
// Coordenadas en un círculo de radio 1 centrado en (0,0).

export type FlakeKind = 'dendrite' | 'fern' | 'sector' | 'plate' | 'stellarPlate' | 'column' | 'needle'

export interface Seg { x1: number, y1: number, x2: number, y2: number, w: number }
export interface Flake { segs: Seg[], polys: number[][], fills: number[][] }

export const KINDS: FlakeKind[] = ['dendrite', 'fern', 'sector', 'plate', 'stellarPlate', 'column', 'needle']

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const S60 = Math.sin(Math.PI / 3)
const C60 = Math.cos(Math.PI / 3)

function rot(x: number, y: number, a: number): [number, number] {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [x * c - y * s, x * s + y * c]
}

export function hexagon(r: number, phase = -Math.PI / 2): number[] {
  const p: number[] = []
  for (let i = 0; i < 6; i++) {
    const a = phase + i * Math.PI / 3
    p.push(Math.cos(a) * r, Math.sin(a) * r)
  }
  return p
}

/**
 * Construye un copo.
 * @param kind tipo de cristal
 * @param seed semilla (misma semilla => mismo copo)
 * @param g crecimiento 0..1 (para animar la formación)
 */
export function makeFlake(kind: FlakeKind, seed = 1, g = 1): Flake {
  const r = rng(seed)
  const arm: Seg[] = []
  const armFills: number[][] = []
  const polys: number[][] = []
  const fills: number[][] = []
  const grow = (t: number, len: number) => Math.max(0, Math.min(1, (g - t) / Math.max(0.001, 1 - t))) * len

  const core = Math.min(1, g * 4) * (kind === 'plate' ? 0.16 : 0.1)
  if (g > 0)
    fills.push(hexagon(core))

  const L = g // longitud del brazo
  const w = 0.03 + r() * 0.012

  const branch = (t: number, len: number, ang: number, width: number, sub = 0) => {
    const bl = grow(t, len)
    if (bl <= 0.001)
      return
    const x = t
    for (const sgn of [1, -1]) {
      const dx = Math.cos(ang) * bl
      const dy = Math.sin(ang) * bl * sgn
      arm.push({ x1: x, y1: 0, x2: x + dx, y2: dy, w: width })
      for (let k = 1; k <= sub; k++) {
        const tt = k / (sub + 1)
        const sl = bl * (1 - tt) * 0.45
        const bx = x + dx * tt
        const by = dy * tt
        arm.push({ x1: bx, y1: by, x2: bx + sl * 0.8, y2: by, w: width * 0.7 })
      }
    }
  }

  const paddle = (t0: number, t1: number, half: number) => {
    const a = Math.min(t0, L)
    const b = Math.min(t1, L)
    if (b - a <= 0.01)
      return
    const h = half * Math.min(1, (b - a) / (t1 - t0) + 0.2)
    armFills.push([a, 0, a + h * C60 * 1.2, h, b - h * 0.6, h, b, 0, b - h * 0.6, -h, a + h * C60 * 1.2, -h])
  }

  switch (kind) {
    case 'dendrite': {
      arm.push({ x1: 0, y1: 0, x2: L, y2: 0, w })
      const n = 3 + Math.floor(r() * 2)
      for (let i = 0; i < n; i++) {
        const t = 0.22 + (i / n) * 0.62 + r() * 0.05
        branch(t, (1 - t) * (0.5 + r() * 0.3), Math.PI / 3, w * 0.8, Math.floor(r() * 2))
      }
      break
    }
    case 'fern': {
      arm.push({ x1: 0, y1: 0, x2: L, y2: 0, w: w * 0.9 })
      const n = 7 + Math.floor(r() * 4)
      for (let i = 0; i < n; i++) {
        const t = 0.15 + (i / n) * 0.8
        const len = (1 - t) * 0.45 + 0.05 + r() * 0.05
        branch(t, len, Math.PI / 3, w * 0.55)
      }
      break
    }
    case 'sector': {
      arm.push({ x1: 0, y1: 0, x2: L, y2: 0, w: w * 0.8 })
      paddle(0.35 + r() * 0.1, 1, 0.12 + r() * 0.06)
      const t = 0.5 + r() * 0.15
      branch(t, 0.18 + r() * 0.1, Math.PI / 3, w * 0.7)
      break
    }
    case 'plate': {
      const R = 0.72 * g
      if (R > 0) {
        fills.push(hexagon(R))
        polys.push(hexagon(R * 0.78))
        polys.push(hexagon(R * 0.35))
      }
      break
    }
    case 'stellarPlate': {
      const R = 0.3 * Math.min(1, g * 2)
      fills.push(hexagon(R))
      polys.push(hexagon(R * 0.6))
      arm.push({ x1: R, y1: 0, x2: Math.max(R, L * 0.8), y2: 0, w })
      paddle(0.62, 1, 0.14)
      break
    }
    case 'column': {
      // prisma hexagonal visto de lado
      const hl = 0.75 * g
      const hw = 0.28 * Math.min(1, g * 2)
      fills.push([-hw, -hl, hw, -hl, hw, hl, -hw, hl])
      polys.push([-hw * 0.35, -hl, -hw * 0.35, hl])
      polys.push([hw * 0.35, -hl, hw * 0.35, hl])
      polys.push([-hw, -hl, -hw * 0.5, -hl - hw * 0.35, hw * 0.5, -hl - hw * 0.35, hw, -hl])
      return { segs: [], polys, fills }
    }
    case 'needle': {
      const hl = 0.95 * g
      fills.push([-0.05, -hl, 0.05, -hl, 0.05, hl, -0.05, hl])
      for (let i = 0; i < 2; i++) {
        const o = (r() - 0.5) * 0.25
        fills.push([o - 0.035, -hl * 0.8, o + 0.035, -hl * 0.8, o + 0.035, hl * 0.6, o - 0.035, hl * 0.6])
      }
      return { segs: [], polys, fills }
    }
  }

  const segs: Seg[] = []
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 - Math.PI / 2
    for (const s of arm) {
      const [x1, y1] = rot(s.x1, s.y1, a)
      const [x2, y2] = rot(s.x2, s.y2, a)
      segs.push({ x1, y1, x2, y2, w: s.w })
    }
    for (const f of armFills) {
      const p: number[] = []
      for (let k = 0; k < f.length; k += 2) {
        const [x, y] = rot(f[k], f[k + 1], a)
        p.push(x, y)
      }
      fills.push(p)
    }
  }
  if (kind === 'plate') {
    // crestas hacia los vértices
    for (let i = 0; i < 6; i++) {
      const R = 0.72 * g
      const [x1, y1] = rot(R * 0.35, 0, i * Math.PI / 3 - Math.PI / 2)
      const [x2, y2] = rot(R * 0.78, 0, i * Math.PI / 3 - Math.PI / 2)
      segs.push({ x1, y1, x2, y2, w: 0.025 })
    }
  }
  return { segs, polys, fills }
}

/** Dibuja un copo en un canvas 2D. */
export function drawFlake(ctx: CanvasRenderingContext2D, f: Flake, size: number, color = '#ffffff') {
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const s of f.segs) {
    ctx.lineWidth = Math.max(1, s.w * size)
    ctx.beginPath()
    ctx.moveTo(s.x1 * size, s.y1 * size)
    ctx.lineTo(s.x2 * size, s.y2 * size)
    ctx.stroke()
  }
  ctx.globalAlpha *= 0.55
  for (const p of f.fills) {
    ctx.beginPath()
    for (let i = 0; i < p.length; i += 2)
      i === 0 ? ctx.moveTo(p[i] * size, p[i + 1] * size) : ctx.lineTo(p[i] * size, p[i + 1] * size)
    ctx.closePath()
    ctx.fill()
  }
  ctx.globalAlpha /= 0.55
  ctx.lineWidth = Math.max(1, 0.02 * size)
  for (const p of f.polys) {
    ctx.beginPath()
    for (let i = 0; i < p.length; i += 2)
      i === 0 ? ctx.moveTo(p[i] * size, p[i + 1] * size) : ctx.lineTo(p[i] * size, p[i + 1] * size)
    if (p.length > 4)
      ctx.closePath()
    ctx.stroke()
  }
  ctx.restore()
}

/** Pre-renderiza sprites de copos variados (para el viento). */
export function makeSprites(count = 16, px = 96): HTMLCanvasElement[] {
  const out: HTMLCanvasElement[] = []
  const kinds: FlakeKind[] = ['dendrite', 'fern', 'sector', 'stellarPlate', 'plate', 'dendrite', 'column', 'needle']
  for (let i = 0; i < count; i++) {
    const c = document.createElement('canvas')
    c.width = c.height = px
    const ctx = c.getContext('2d')!
    ctx.translate(px / 2, px / 2)
    ctx.shadowColor = 'rgba(200,230,255,0.9)'
    ctx.shadowBlur = px * 0.06
    const kind = kinds[i % kinds.length]
    drawFlake(ctx, makeFlake(kind, 101 + i * 37), px * 0.44)
    out.push(c)
  }
  return out
}

export const SIN60 = S60
