<script setup lang="ts">
// ¿Por qué la nieve es blanca? (frases 24–27)
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import type { FlakeKind } from '../utils/flake'
import Flake from './Flake.vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

const kinds: FlakeKind[] = ['dendrite', 'sector', 'fern', 'stellarPlate', 'plate', 'dendrite']
// copos que caen y se amontonan
const pile = Array.from({ length: 22 }, (_, i) => {
  const col = i % 8
  const row = Math.floor(i / 8)
  return {
    x: 120 + col * 85 + (row % 2) * 40 + Math.sin(i * 7.1) * 18,
    y: 300 - row * 48 + Math.cos(i * 3.3) * 10,
    r: (i * 47) % 360,
    s: 92 + (i * 13) % 40,
    kind: kinds[i % kinds.length],
    seed: 40 + i,
    d: (i % 8) * 0.07 + row * 0.25,
  }
})
const air = [[205, 300], [370, 262], [520, 310], [660, 270], [300, 220], [580, 215]]
const rays = [
  'M40,10 L240,265 L330,225 L300,300 L430,250 L470,320 L560,240 L900,30',
  'M110,0 L380,280 L450,215 L520,300 L610,245 L680,300 L760,230 L900,110',
  'M0,80 L180,290 L270,230 L350,310 L410,240 L640,315 L700,240 L900,190',
]
</script>

<template>
  <div class="ws" :class="`s${step}`">
    <svg viewBox="0 0 900 400" class="svg">
      <defs>
        <radialGradient id="glowWhite" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".45" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <!-- suelo -->
      <line x1="40" y1="352" x2="860" y2="352" stroke="rgba(207,227,245,.3)" stroke-width="1" />
      <!-- brillo blanco final -->
      <ellipse cx="450" cy="300" rx="420" ry="95" fill="url(#glowWhite)" class="whiteout" />

      <!-- montón de cristales -->
      <g v-for="(f, i) in pile" :key="i" class="pf"
         :style="{ '--x': `${f.x}px`, '--y': `${f.y}px`, '--r': `${f.r}deg`, animationDelay: `${f.d}s` }">
        <foreignObject :x="-f.s / 2" :y="-f.s / 2" :width="f.s" :height="f.s">
          <div class="fo"><Flake :kind="f.kind" :seed="f.seed" :size="f.s" :glow="false" class="pflake" /></div>
        </foreignObject>
      </g>

      <!-- burbujas de aire -->
      <g class="airs">
        <g v-for="([x, y], i) in air" :key="i" :transform="`translate(${x} ${y})`">
          <circle r="16" class="air" :style="{ animationDelay: `${i * 0.15}s` }" />
        </g>
      </g>

      <!-- rayos de luz que rebotan -->
      <g class="rays">
        <path v-for="(d, i) in rays" :key="i" :d="d" pathLength="1" class="ray" :style="{ animationDelay: `${i * 0.5}s` }" />
      </g>
      <g class="sun" transform="translate(48 34)">
        <circle r="9" fill="none" stroke="#e6cf9a" stroke-width="1" />
        <circle r="3" fill="#e6cf9a" />
        <line v-for="i in 12" :key="i" x1="13" y1="0" :x2="i % 2 ? 20 : 17" y2="0" stroke="#e6cf9a" stroke-width=".8" :transform="`rotate(${i * 30})`" />
      </g>
    </svg>
    <div class="labels">
      <span class="kw" :class="{ on: step >= 0 }">重なり</span>
      <span class="kw" :class="{ on: step >= 1 }">空気</span>
      <span class="kw" :class="{ on: step >= 2 }">透明</span>
      <span class="kw" :class="{ on: step >= 3 }">光</span>
    </div>
  </div>
</template>

<style scoped>
.ws { width: 100%; height: 100%; position: relative; }
.svg { width: 100%; height: 100%; overflow: visible; }
.fo { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.pf {
  transform: translate(var(--x), -120px) rotate(0deg);
  opacity: 0;
  animation: land 1.8s cubic-bezier(.35,.1,.3,1) forwards;
}
@keyframes land {
  0% { transform: translate(var(--x), -120px) rotate(0deg); opacity: 0; }
  20% { opacity: 1; }
  100% { transform: translate(var(--x), var(--y)) rotate(var(--r)); opacity: 1; }
}
/* el cristal se "rompe": se aplasta un poco y pierde nitidez */
.pflake { transition: opacity 1s, filter 1s; }
.ws .pflake { animation: crumble 1.2s 2.2s forwards; }
@keyframes crumble { to { filter: blur(.6px); transform: scale(.92, .78); } }
.s2 .pflake, .s3 .pflake { opacity: .35; }
.air { fill: rgba(207,227,245,.05); stroke: rgba(207,227,245,.55); stroke-width: .8; stroke-dasharray: 2 3; animation: breathe 3s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
@keyframes breathe { from { transform: scale(.9); } to { transform: scale(1.1); } }
.air-t { fill: #cfe8fa; font-size: 11px; }
.airs { opacity: 0; transition: opacity .8s; }
.s1 .airs { opacity: 1; }
.ray {
  fill: none; stroke: #f3e2b8; stroke-width: 1.2; stroke-linejoin: round;
  stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0;
  filter: drop-shadow(0 0 4px rgba(230,207,154,.9));
}
.s3 .ray { opacity: 1; animation: beam 2.4s ease-in-out forwards; }
@keyframes beam { to { stroke-dashoffset: 0; } }
.sun { opacity: 0; transition: opacity .8s; }
.s3 .sun { opacity: 1; }
.whiteout { opacity: 0; transition: opacity 2s 2.2s; }
.s3 .whiteout { opacity: 1; }
.s3 .pflake { opacity: 1; transition-delay: 2.4s; }
.labels { position: absolute; left: 0; right: 0; bottom: -4px; display: flex; gap: 48px; justify-content: center; font-size: 1.4rem; }
.labels .kw { opacity: .18; transition: opacity .6s; }
.labels .kw.on { opacity: 1; }
</style>
