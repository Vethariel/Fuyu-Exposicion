<script setup lang="ts">
// Copo de papel: doblar → cortar → desdoblar (frases 10–12).
// Los cortes son agujeros dentro del mismo trazo (fill-rule: evenodd),
// sin máscaras ni filtros: así la animación no se congela.
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

const R = 175
type Pt = [number, number]
const p = (r: number, deg: number): Pt => {
  const a = deg * Math.PI / 180
  return [Math.cos(a) * r, Math.sin(a) * r]
}
// medio círculo apoyado en un borde de la cuña (el doblez), hacia adentro
function semicircle(r: number, edgeDeg: number, h: number, inwardSign: number): Pt[] {
  const [cx, cy] = p(r, edgeDeg)
  const a0 = edgeDeg * Math.PI / 180
  const out: Pt[] = []
  for (let i = 0; i <= 16; i++) {
    const t = a0 + inwardSign * Math.PI * (i / 16)
    out.push([cx - Math.cos(t) * h, cy - Math.sin(t) * h])
  }
  return out
}
// muesca en el borde exterior que sigue el arco
const rimNotch: Pt[] = [...Array.from({ length: 12 }, (_, i) => p(R, 4 + i * 2)), p(142, 15)]

const holes: Pt[][] = [
  [p(55, 30), p(92, 30), p(76, 19)],
  [p(118, 30), p(158, 30), p(134, 20)],
  [p(70, 8), p(86, 12), p(70, 17), p(54, 12)],
  [p(132, 0), p(166, 0), p(150, 8)],
  [p(96, 10), p(112, 14), p(100, 18)],
  semicircle(102, 0, 11, -1),
  semicircle(36, 0, 7, -1),
  semicircle(105, 30, 6, 1),
]
const cuts: Pt[][] = [...holes, rimNotch]
const f = (n: number) => n.toFixed(2)
const poly = (pts: Pt[]) => `M${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' L')} Z`
const wedge = `M0,0 L${f(R)},0 A${R},${R} 0 0 1 ${p(R, 30).map(f).join(',')} Z`
// la muesca del borde va dentro del contorno (así el borde no se dibuja sobre ella)
const arcTo = (deg: number) => `A${R},${R} 0 0 1 ${p(R, deg).map(f).join(',')}`
const outline = `M0,0 L${f(R)},0 ${arcTo(4)} L${p(142, 15).map(f).join(',')} L${p(R, 26).map(f).join(',')} ${arcTo(30)} Z`
const wedgeCut = `${outline} ${holes.map(poly).join(' ')}`
const guides = cuts.map(pts => pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' '))

// árbol de Navidad (paso 0): silueta, guirnaldas, adornos de copos y estrella
const tree = 'M0,-138 L42,-80 L22,-80 L70,-18 L42,-18 L100,52 L-100,52 L-42,-18 L-70,-18 L-22,-80 L-42,-80 Z'
const garlands = ['M-28,-70 Q4,-56 34,-74', 'M-52,-8 Q2,12 58,-12', 'M-82,40 Q0,64 88,36']
const ornaments: { x: number, y: number, s: number }[] = [
  { x: -8, y: -96, s: 6 }, { x: 18, y: -50, s: 7 }, { x: -30, y: -38, s: 6 }, { x: 34, y: 6, s: 7 },
  { x: -16, y: 18, s: 8 }, { x: 62, y: 30, s: 6 }, { x: -64, y: 26, s: 7 }, { x: 8, y: 36, s: 6 },
]
const glyph = (s: number) => [0, 60, 120].map(d => {
  const a = d * Math.PI / 180
  return `M${f(-Math.cos(a) * s)},${f(-Math.sin(a) * s)} L${f(Math.cos(a) * s)},${f(Math.sin(a) * s)}`
}).join(' ') + ' ' + [0, 60, 120, 180, 240, 300].map((d) => {
  const a = d * Math.PI / 180
  const bx = Math.cos(a) * s * 0.6
  const by = Math.sin(a) * s * 0.6
  const l = s * 0.3
  return `M${f(bx + Math.cos(a + 0.9) * l)},${f(by + Math.sin(a + 0.9) * l)} L${f(bx)},${f(by)} L${f(bx + Math.cos(a - 0.9) * l)},${f(by + Math.sin(a - 0.9) * l)}`
}).join(' ')
const star = Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5
  const rr = i % 2 ? 5 : 12
  return `${f(Math.cos(a) * rr)},${f(Math.sin(a) * rr - 146)}`
}).join(' ')

// doblado (paso 折る): la hoja cuadrada se divide en 12 sectores de 30°;
// cada uno se refleja en los pliegues que le tocan hasta quedar en la cuña 0–30°.
const HALF = 150
function rayHit(deg: number): Pt {
  const a = deg * Math.PI / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  const k = HALF / Math.max(Math.abs(c), Math.abs(s))
  return [c * k, s * k]
}
const folds = Array.from({ length: 12 }, (_, i) => {
  const a0 = i * 30
  const pts: Pt[] = [[0, 0], rayHit(a0)]
  const corner = [45, 135, 225, 315].find(c => c > a0 && c < a0 + 30)
  if (corner !== undefined)
    pts.push(rayHit(corner))
  pts.push(rayHit(a0 + 30))
  let m = a0 + 15
  const f1 = m > 180
  if (f1) m = 360 - m
  const f2 = m > 90
  if (f2) m = 180 - m
  const f3 = m > 60
  if (f3) m = 120 - m
  const f4 = m > 30
  return { pts: pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' '), f1, f2, f3, f4, key: +f4 * 8 + +f3 * 4 + +f2 * 2 + +f1 }
}).sort((a, b) => a.key - b.key)

const copies = Array.from({ length: 12 }, (_, i) => ({
  rot: Math.floor(i / 2) * 60,
  mirror: i % 2 === 1,
  delay: Math.floor(i / 2) * 0.12 + (i % 2) * 0.25,
}))
function tf(c: typeof copies[number]) {
  if (step.value < 3)
    return 'rotate(0deg) scale(1, 1)'
  return `rotate(${c.rot}deg) scale(1, ${c.mirror ? -1 : 1})`
}
</script>

<template>
  <div class="paper" :class="`s${step}`">
    <svg viewBox="-200 -200 400 400" class="svg">
      <defs>
        <radialGradient id="starHalo">
          <stop offset="0%" stop-color="#e6cf9a" stop-opacity=".55" />
          <stop offset="100%" stop-color="#e6cf9a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="paperHalo">
          <stop offset="55%" stop-color="#bedcfa" stop-opacity=".22" />
          <stop offset="100%" stop-color="#bedcfa" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- halo fijo (en lugar de un filtro de sombra que se recalcula) -->
      <circle r="215" fill="url(#paperHalo)" class="halo" />

      <!-- árbol de Navidad (クリスマス) -->
      <g class="tree" :class="{ on: step === 0 }">
       <g transform="translate(-15 32) scale(1.45)">
        <path :d="tree" class="tree-line" pathLength="1" />
        <rect x="-11" y="52" width="22" height="26" class="tree-line trunk" />
        <line x1="-70" y1="80" x2="70" y2="80" class="ground" />
        <path v-for="(g, i) in garlands" :key="`g${i}`" :d="g" class="garland" pathLength="1"
              :style="{ animationDelay: `${1.5 + i * 0.25}s` }" />
        <g v-for="(o, i) in ornaments" :key="`o${i}`" :transform="`translate(${o.x} ${o.y})`">
          <path :d="glyph(o.s)" class="ornament" :style="{ animationDelay: `${2.1 + i * 0.12}s, ${3.2 + i * 0.37}s` }" />
        </g>
        <circle cx="0" cy="-146" r="34" fill="url(#starHalo)" class="star-halo" />
        <polygon :points="star" class="star" />
       </g>
      </g>

      <g class="zoom">
        <!-- 折る: la hoja se dobla en mitades y tercios hasta la cuña -->
        <g class="fold" :class="{ on: step === 1 }">
          <g v-for="(pc, i) in folds" :key="`f${i}`" class="f4" :class="{ mv: pc.f4 }">
            <g class="f3" :class="{ mv: pc.f3 }">
              <g class="f2" :class="{ mv: pc.f2 }">
                <g class="f1" :class="{ mv: pc.f1 }">
                  <polygon :points="pc.pts" class="leaf" />
                </g>
              </g>
            </g>
          </g>
          <g class="creases">
            <line x1="-150" y1="0" x2="150" y2="0" />
            <line x1="0" y1="-150" x2="0" y2="150" />
          </g>
        </g>

        <!-- cuña (12 capas) que se desdobla -->
        <g class="flower" :style="{ opacity: step >= 1 ? 1 : 0 }">
          <g v-for="(c, i) in copies" :key="i" class="copy"
             :style="{ transform: tf(c), transitionDelay: step >= 3 ? `${c.delay}s` : '0s' }">
            <path :d="wedge" class="w plain" :class="{ odd: c.mirror, gone: step >= 2 }" />
            <path :d="wedgeCut" class="w cut" :class="{ odd: c.mirror, shown: step >= 2 }" fill-rule="evenodd" />
          </g>
        </g>

        <!-- guías de corte -->
        <g v-if="step === 2" class="guides">
          <polygon v-for="(g, i) in guides" :key="i" :points="g" class="guide" pathLength="1" :style="{ animationDelay: `${i * 0.12}s` }" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.paper { width: 100%; height: 100%; }
.svg { width: 100%; height: 100%; overflow: visible; }
.tree { opacity: 0; transition: opacity .6s; }
.tree.on { opacity: 1; }
.tree-line { fill: none; stroke: #f1f7fd; stroke-width: 1.2; stroke-linejoin: round; }
.tree path.tree-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
.tree.on path.tree-line { animation: trace 1.6s .2s cubic-bezier(.4,0,.2,1) forwards; }
.trunk { opacity: 0; transition: opacity .8s 1s; }
.tree.on .trunk { opacity: .8; }
.ground { stroke: rgba(207,227,245,.4); stroke-width: .8; }
.garland { fill: none; stroke: #e6cf9a; stroke-width: .9; stroke-dasharray: 1; stroke-dashoffset: 1; }
.tree.on .garland { animation: trace 1s ease-in-out forwards; }
.ornament { fill: none; stroke: #f1f7fd; stroke-width: 1; stroke-linecap: round; opacity: 0; transform-box: fill-box; transform-origin: center; }
.tree.on .ornament { animation: pop .8s cubic-bezier(.3,1.4,.5,1) forwards, twinkle 2.4s ease-in-out infinite alternate; }
@keyframes pop { from { opacity: 0; transform: scale(0) rotate(-60deg); } to { opacity: 1; transform: none; } }
@keyframes twinkle { from { opacity: 1; } to { opacity: .45; } }
.star { fill: #e6cf9a; opacity: 0; transform-box: fill-box; transform-origin: center; }
.tree.on .star { animation: pop 1s 2.9s cubic-bezier(.3,1.4,.5,1) forwards; }
.star-halo { opacity: 0; }
.tree.on .star-halo { animation: halo 3s 3.2s ease-in-out infinite alternate; }
@keyframes halo { from { opacity: .4; } to { opacity: 1; } }
.flower { transition: opacity .6s .2s; }
.s1 .flower { transition-delay: 2.9s; }
.zoom { transition: transform .9s ease; will-change: transform; }
.s1 .zoom { transition-delay: 2.6s; }
/* doblado */
.fold { opacity: 0; }
.fold.on { animation: foldshow 3.4s forwards; }
@keyframes foldshow { 0% { opacity: 0; } 8% { opacity: 1; } 86% { opacity: 1; } 100% { opacity: 0; } }
/* mismo color en relleno y borde: las divisiones internas no se ven */
.leaf { fill: #eef5fc; stroke: #eef5fc; stroke-width: .8; stroke-linejoin: round; }
.creases { stroke: rgba(142, 163, 196, .75); stroke-width: .8; stroke-dasharray: 3 5; }
.fold.on .creases { animation: creases .45s .1s forwards; opacity: 0; }
@keyframes creases { 0% { opacity: 0; } 40% { opacity: 1; } 100% { opacity: 0; } }
.f1, .f2, .f3, .f4 { transform-origin: 0 0; }
.fold.on .f1.mv { animation: fold1 .55s .45s ease-in-out forwards; }
.fold.on .f2.mv { animation: fold2 .55s 1.05s ease-in-out forwards; }
.fold.on .f3.mv { animation: fold3 .5s 1.65s ease-in-out forwards; }
.fold.on .f4.mv { animation: fold4 .5s 2.2s ease-in-out forwards; }
/* reflejar sobre la línea de pliegue (ángulo θ): rotate(θ) scale(1,-1) rotate(-θ) */
@keyframes fold1 { from { transform: rotate(0deg) scale(1, 1) rotate(0deg); } to { transform: rotate(0deg) scale(1, -1) rotate(0deg); } }
@keyframes fold2 { from { transform: rotate(90deg) scale(1, 1) rotate(-90deg); } to { transform: rotate(90deg) scale(1, -1) rotate(-90deg); } }
@keyframes fold3 { from { transform: rotate(60deg) scale(1, 1) rotate(-60deg); } to { transform: rotate(60deg) scale(1, -1) rotate(-60deg); } }
@keyframes fold4 { from { transform: rotate(30deg) scale(1, 1) rotate(-30deg); } to { transform: rotate(30deg) scale(1, -1) rotate(-30deg); } }
.s1 .zoom, .s2 .zoom { transform: translate(-150px, -75px) scale(1.7); }
.s3 .flower { animation: spin 40s linear 2.5s infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.copy { transition: transform 1.3s cubic-bezier(.45,.05,.2,1); }
.w { fill: rgba(241,247,253,.93); stroke: rgba(255,255,255,.9); stroke-width: .6; }
.w.odd { fill: rgba(226,237,249,.93); }
/* el papel sin cortar se cambia por el cortado cuando terminan las guías */
.plain { transition: opacity .4s 1.4s; }
.plain.gone { opacity: 0; }
.cut { opacity: 0; transition: opacity .4s 1.4s; }
.cut.shown { opacity: 1; }
.halo { opacity: 0; transition: opacity 1.6s 1s; }
.s3 .halo { opacity: 1; }
.guide { fill: none; stroke: #e6cf9a; stroke-width: 1; stroke-dasharray: 1; stroke-dashoffset: 1; animation: trace .9s ease-in-out forwards; }
@keyframes trace { to { stroke-dashoffset: 0; } }
</style>
