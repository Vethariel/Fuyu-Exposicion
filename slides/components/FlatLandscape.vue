<script setup lang="ts">
// Paisaje nocturno de invierno, sin copos (todavía no hay spoiler).
const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 137.5) % 900,
  y: ((i * 61.7) % 190) + 6,
  r: 0.5 + ((i * 7) % 10) / 12,
  d: (i * 0.37) % 4,
}))
// montañas: [crestas, color arriba, color abajo]
const ridges = [
  'M0,250 L70,215 L120,228 L190,150 L240,185 L300,140 L360,195 L420,168 L480,110 L540,170 L600,150 L660,190 L730,128 L800,175 L860,160 L900,180',
  'M0,300 L90,250 L150,268 L230,215 L300,262 L380,228 L450,270 L540,222 L620,262 L700,232 L780,272 L860,240 L900,256',
  'M0,345 L120,312 L230,330 L340,300 L450,332 L560,308 L680,338 L790,315 L900,330',
]
const close = (d: string) => `${d} L900,420 L0,420 Z`

defineProps<{ sparkle?: boolean, focus?: boolean }>()

// altura de una cresta en x (interpolación lineal entre sus puntos)
const pts = (d: string) => [...d.matchAll(/(\d+),(\d+)/g)].map(m => [+m[1], +m[2]])
function ridgeY(d: string, x: number) {
  const p = pts(d)
  for (let i = 1; i < p.length; i++) {
    if (x <= p[i][0]) {
      const k = (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])
      return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k
    }
  }
  return p[p.length - 1][1]
}
const rnd = (i: number, k: number) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s) }
// destellos: muchos en la nieve del frente, algunos en las cumbres
const sparks = [
  ...Array.from({ length: 46 }, (_, i) => {
    const x = 10 + rnd(i, 1) * 880
    const top = ridgeY(ridges[2], x)
    return { x, y: top + 6 + rnd(i, 2) ** 1.4 * (405 - top), s: 4.5 + rnd(i, 3) * 7 }
  }),
  ...pts(ridges[1]).filter((p, i, a) => i > 0 && i < a.length - 1 && p[1] < a[i - 1][1] && p[1] < a[i + 1][1])
    .flatMap(([x, y], j) => [0, 1].map(k => ({ x: x + (k ? 14 : -10) + rnd(j, k) * 6, y: y + 8 + k * 10, s: 2.5 + rnd(j, 5 + k) * 3 }))),
].map((s, i) => ({ ...s, dur: 2.2 + rnd(i, 7) * 1.8, delay: rnd(i, 8) * 2.4 }))
const star4 = (s: number) => `M0,${-s} L${s * 0.22},${-s * 0.22} L${s},0 L${s * 0.22},${s * 0.22} L0,${s} L${-s * 0.22},${s * 0.22} L${-s},0 L${-s * 0.22},${-s * 0.22} Z`
</script>

<template>
  <svg viewBox="0 0 900 420" class="land" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a1330" />
        <stop offset="100%" stop-color="#1b2f5e" />
      </linearGradient>
      <linearGradient id="m0" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c9d9ec" />
        <stop offset="35%" stop-color="#5d76a3" />
        <stop offset="100%" stop-color="#1d2f5a" />
      </linearGradient>
      <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e3edf8" />
        <stop offset="30%" stop-color="#7f97c0" />
        <stop offset="100%" stop-color="#26396a" />
      </linearGradient>
      <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="60%" stop-color="#dfe9f5" />
        <stop offset="100%" stop-color="#b8cbe4" />
      </linearGradient>
      <radialGradient id="moonglow">
        <stop offset="0%" stop-color="#fff6df" stop-opacity=".55" />
        <stop offset="100%" stop-color="#fff6df" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dfe9f7" stop-opacity="0" />
        <stop offset="50%" stop-color="#dfe9f7" stop-opacity=".22" />
        <stop offset="100%" stop-color="#dfe9f7" stop-opacity="0" />
      </linearGradient>
      <clipPath id="snowclip">
        <path :d="close(ridges[2])" />
        <rect x="-300" y="419" width="1500" height="600" />
      </clipPath>
      <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="50%" stop-color="#ffffff" stop-opacity=".85" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <mask id="crescent">
        <circle cx="720" cy="86" r="30" fill="white" />
        <circle cx="733" cy="78" r="27" fill="black" />
      </mask>
    </defs>

    <rect width="900" height="420" fill="url(#sky)" />
    <!-- foco: la cámara se acerca a la nieve antes de revelar el copo -->
    <g class="world" :class="{ focus }">
    <g class="l l0">
      <circle v-for="(s, i) in stars" :key="i" :cx="s.x" :cy="s.y" :r="s.r" class="star" :style="{ animationDelay: `${s.d}s` }" />
      <circle cx="720" cy="86" r="110" fill="url(#moonglow)" />
      <rect x="680" y="50" width="80" height="80" fill="#fff6df" mask="url(#crescent)" />
    </g>

    <g class="l l1">
      <path :d="close(ridges[0])" fill="url(#m0)" />
      <path :d="ridges[0]" class="ridge" />
    </g>
    <rect x="0" y="200" width="900" height="80" fill="url(#mist)" class="l l1 mist" />
    <g class="l l2">
      <path :d="close(ridges[1])" fill="url(#m1)" />
      <path :d="ridges[1]" class="ridge" />
    </g>
    <g class="l l3">
      <path :d="close(ridges[2])" fill="url(#m2)" />
      <!-- nieve extra bajo el borde: solo se ve durante el acercamiento -->
      <rect x="-300" y="419" width="1500" height="600" fill="#b8cbe4" />
      <path :d="ridges[2]" class="ridge strong" />
    </g>

    <!-- 真っ白: la nieve brilla -->
    <g :class="{ on: sparkle }" class="shine">
      <g clip-path="url(#snowclip)">
        <rect x="-300" y="280" width="1500" height="740" fill="#ffffff" class="glow" />
        <rect x="-260" y="280" width="220" height="140" fill="url(#sweep)" class="sweep" />
      </g>
      <g v-for="(s, i) in sparks" :key="i" :transform="`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`">
        <g class="spark" :style="{ animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }">
          <path :d="star4(s.s)" />
          <circle :r="s.s * 0.18" />
        </g>
      </g>
    </g>
    </g>

    <!-- destello que crece en el centro del acercamiento (no se escala con el mundo) -->
    <g class="glint" :class="{ on: focus }" transform="translate(450 232)">
      <circle r="70" class="glint-halo" />
      <g class="glint-star">
        <path :d="star4(42)" />
        <path :d="star4(22)" transform="rotate(45)" class="thin" />
        <circle r="5" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.land { width: 100%; height: 100%; border-radius: 4px; }
.world { transform-origin: 450px 372px; transition: transform 3.4s cubic-bezier(.45,0,.2,1), filter 3.4s ease; }
.world.focus { transform: translate(0px, -140px) scale(2.3); filter: brightness(.92); }
.glint { opacity: 0; transition: opacity 1.2s ease 1.4s; }
.glint.on { opacity: 1; }
.glint-halo { fill: url(#moonglow); opacity: 1; }
.glint-star { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.glint.on .glint-star { animation: glintgrow 2.6s 1.4s cubic-bezier(.2,.8,.2,1) forwards, glintspin 9s 1.4s linear infinite; }
.glint-star path { fill: #ffffff; filter: drop-shadow(0 0 2px rgba(70,110,180,.95)) drop-shadow(0 0 10px rgba(255,255,255,1)); }
.glint-star path.thin { opacity: .6; }
.glint-star circle { fill: #e6cf9a; }
@keyframes glintgrow { from { transform: scale(0); } to { transform: scale(1); } }
@keyframes glintspin { from { rotate: 0deg; } to { rotate: 360deg; } }
.ridge { fill: none; stroke: rgba(255,255,255,.75); stroke-width: 1; stroke-linejoin: round; }
.ridge.strong { stroke: rgba(255,255,255,.95); }
.star { fill: #fff; animation: twinkle 4s ease-in-out infinite alternate; }
@keyframes twinkle { from { opacity: .2; } to { opacity: .9; } }
.l { opacity: 0; transform: translateY(24px); animation: up 1.6s cubic-bezier(.2,.8,.2,1) forwards; }
.l0 { animation-delay: .1s; }
.l1 { animation-delay: .4s; }
.l2 { animation-delay: .7s; }
.l3 { animation-delay: 1s; }
.mist { animation: up 1.6s .4s cubic-bezier(.2,.8,.2,1) forwards, drift 14s 2s ease-in-out infinite alternate; }
@keyframes up { to { opacity: 1; transform: translateY(0); } }
/* destellos de 真っ白 */
.shine .glow { opacity: 0; transition: opacity 1.6s ease; }
.shine.on .glow { opacity: .14; }
.shine .sweep { opacity: 0; }
.shine.on .sweep { animation: sweep 2.6s .2s cubic-bezier(.4,0,.2,1) forwards; }
@keyframes sweep {
  0% { opacity: 1; transform: translateX(0) skewX(-20deg); }
  100% { opacity: 1; transform: translateX(1200px) skewX(-20deg); }
}
.spark { opacity: 0; transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 1.5px rgba(80,120,190,.9)) drop-shadow(0 0 5px rgba(255,255,255,1)); }
.spark path { fill: #ffffff; }
.spark circle { fill: #fff8e3; }
.shine.on .spark { animation-name: glint; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }
@keyframes glint {
  0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
  45% { opacity: 1; transform: scale(1) rotate(30deg); }
  60% { opacity: .9; transform: scale(.8) rotate(40deg); }
}
@keyframes drift { from { transform: translateX(0); } to { transform: translateX(-40px); } }
</style>
