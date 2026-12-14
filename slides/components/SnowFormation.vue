<script setup lang="ts">
// Formación de un copo, paso a paso con los clics (frases 15–23).
import { useSlideContext } from '@slidev/client'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Flake from './Flake.vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

// valores animados
const g = ref(0)
const fall = ref(0)
const merge = ref(0)
const target = computed(() => {
  const s = step.value
  return {
    g: s < 3 ? 0 : s === 3 ? 0.28 : s === 4 ? 0.62 : s === 5 ? 0.68 : 1,
    fall: s >= 5 ? 1 : 0,
    merge: s >= 7 ? 1 : 0,
  }
})

let raf = 0
let last = 0
function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const tg = target.value
  const sp = step.value === 4 || step.value === 6 ? 0.55 : 1.6
  g.value += (tg.g - g.value) * Math.min(1, dt * sp)
  fall.value += (tg.fall - fall.value) * Math.min(1, dt * 1.4)
  merge.value += (tg.merge - merge.value) * Math.min(1, dt * 1.2)
  raf = requestAnimationFrame(tick)
}
onMounted(() => {
  last = performance.now()
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))

// al retroceder, saltar sin tanta espera
watch(step, (n, o) => {
  if (n < o)
    g.value = target.value.g
})

const captions = ['雲', 'ちり', '六角形', '六本の枝', '水蒸気', '落ちる', '大きく', '一つに']
const cap = computed(() => captions[Math.min(step.value, captions.length - 1)])

// nube hecha de micro-gotitas
const lobes = [[450, 215, 300, 95], [310, 180, 140, 80], [600, 182, 160, 85], [460, 145, 140, 75]]
const droplets = Array.from({ length: 320 }, (_, i) => {
  const [cx, cy, rx, ry] = lobes[i % lobes.length]
  const h = (k: number) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s) }
  const a = h(1) * Math.PI * 2
  const d = Math.sqrt(h(2)) * (0.75 + h(3) * 0.25)
  return { x: cx + Math.cos(a) * rx * d, y: cy + Math.sin(a) * ry * d, r: 0.6 + ((i * 7) % 10) / 7, o: 0.25 + ((i * 3) % 10) / 16, g: i % 3 }
})
// enlaces de la red hexagonal (centro, anillo de 6, anillo de 12)
const links: [number, number][] = []
for (let i = 1; i <= 6; i++) {
  links.push([0, i], [i, (i % 6) + 1], [i, 7 + (i - 1) * 2])
}

// partículas de vapor (posiciones fijas)
const vapor = Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2 + (i % 3) * 0.4
  const d = 150 + (i * 37) % 90
  return { dx: Math.cos(a) * d, dy: Math.sin(a) * d, delay: (i * 0.137) % 2.2 }
})

// moléculas: posición desordenada -> red hexagonal
const molecules = Array.from({ length: 7 }, (_, i) => {
  const a = (i - 1) * Math.PI / 3 - Math.PI / 2
  const hx = i === 0 ? 0 : Math.cos(a) * 34
  const hy = i === 0 ? 0 : Math.sin(a) * 34
  return { hx, hy, rx: Math.sin(i * 12.9) * 46, ry: Math.cos(i * 7.3) * 40 }
})
const extraMolecules = Array.from({ length: 12 }, (_, i) => {
  const a = i * Math.PI / 6 - Math.PI / 2
  const d = i % 2 === 0 ? 68 : 59
  return { hx: Math.cos(a) * d, hy: Math.sin(a) * d, rx: Math.sin(i * 3.1) * 60, ry: Math.cos(i * 5.7) * 55 }
})

// bandas de temperatura/humedad que pasan al caer
const bands = [
  { t: '−5℃', h: '湿度 低', c: 'rgba(120,170,230,0.16)' },
  { t: '−15℃', h: '湿度 高', c: 'rgba(170,140,230,0.16)' },
  { t: '−10℃', h: '湿度 中', c: 'rgba(110,200,220,0.16)' },
  { t: '−20℃', h: '湿度 低', c: 'rgba(140,160,240,0.16)' },
]
</script>

<template>
  <div class="scene">
    <svg viewBox="0 0 900 430" class="svg">
      <defs>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <radialGradient id="ice" cx="40%" cy="35%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#a9d4f5" />
        </radialGradient>
      </defs>

      <!-- capas de la atmósfera: líneas finas que suben mientras cae -->
      <g :style="{ opacity: step >= 6 ? 1 : 0, transition: 'opacity 1.2s' }">
        <g class="bands">
          <g v-for="(b, i) in [...bands, ...bands]" :key="i" :transform="`translate(0 ${i * 140})`">
            <line x1="20" y1="0" x2="880" y2="0" class="band-line" />
            <text x="24" y="26" class="band-t">{{ b.t }}</text>
            <text x="92" y="26" class="band-h">{{ b.h }}</text>
          </g>
        </g>
      </g>

      <!-- líneas de caída -->
      <g :style="{ opacity: fall * (step >= 5 ? 1 : 0) }">
        <line v-for="i in 14" :key="i" class="speed"
              :x1="70 + i * 55" :x2="70 + i * 55" y1="0" y2="50"
              :style="{ animationDelay: `${(i * 0.31) % 1.4}s` }" />
      </g>

      <!-- nube de micro-gotitas -->
      <g :transform="`translate(0 ${-fall * 340})`" :style="{ opacity: 1 - fall * 0.7 }">
        <g v-for="gi in 3" :key="gi" class="cloud-g" :style="{ animationDelay: `${gi * -3}s` }">
          <circle v-for="(d, i) in droplets.filter(d => d.g === gi - 1)" :key="i" :cx="d.x" :cy="d.y" :r="d.r" :fill-opacity="d.o" fill="#dbe9f8" />
        </g>
      </g>

      <!-- copo principal -->
      <g :transform="`translate(${450 - merge * 40} ${215 + fall * 10})`">
        <!-- partícula de polvo -->
        <g :style="{ opacity: step < 3 ? 1 : 0, transition: 'opacity .8s' }">
          <circle r="2.6" fill="#e6cf9a" />
          <circle r="9" class="dust-ring" />
        </g>
        <!-- gotita que se congela -->
        <circle r="15" fill="url(#ice)" fill-opacity=".25" stroke="#e8f2fc" stroke-width="1" class="droplet"
                :style="{ opacity: step >= 1 && step < 3 ? 0.9 : 0, transform: `scale(${step >= 1 ? 1 : 0.2})` }" />

        <!-- vapor que se pega -->
        <g v-if="step === 4 || step === 6">
          <circle v-for="(v, i) in vapor" :key="i" r="1.6" class="vapor"
                  :style="{ '--dx': `${v.dx}px`, '--dy': `${v.dy}px`, animationDelay: `${v.delay}s` }" />
        </g>

        <g :transform="`rotate(${fall * 25})`">
          <foreignObject x="-150" y="-150" width="300" height="300">
            <div class="fo">
              <Flake v-if="g > 0.01" kind="dendrite" :seed="11" :g="g" :size="300" />
            </div>
          </foreignObject>
        </g>

        <!-- segundo copo que se une -->
        <g v-if="step >= 7" :transform="`translate(${(1 - merge) * 320 + 95} ${(1 - merge) * -160 + 55}) rotate(${merge * 40})`">
          <foreignObject x="-80" y="-80" width="160" height="160">
            <div class="fo">
              <Flake kind="sector" :seed="5" :size="160" />
            </div>
          </foreignObject>
        </g>
      </g>

      <!-- lupa: moléculas formando un hexágono -->
      <g transform="translate(745 125)" :style="{ opacity: step === 2 ? 1 : 0, transition: 'opacity 1s' }">
        <circle r="96" fill="rgba(11,20,48,.88)" stroke="rgba(207,227,245,.7)" stroke-width="1" />
        <circle r="102" fill="none" stroke="rgba(207,227,245,.18)" stroke-width="1" />
        <g class="lattice" :class="{ on: step >= 2 }">
          <line v-for="([a, b], i) in links" :key="i"
                :x1="[...molecules, ...extraMolecules][a].hx" :y1="[...molecules, ...extraMolecules][a].hy"
                :x2="[...molecules, ...extraMolecules][b].hx" :y2="[...molecules, ...extraMolecules][b].hy" />
        </g>
        <g v-for="(m, i) in [...molecules, ...extraMolecules]" :key="i"
           class="mol" :style="{ transform: step >= 2 ? `translate(${m.hx}px, ${m.hy}px)` : `translate(${m.rx}px, ${m.ry}px)`, transitionDelay: `${0.3 + i * 0.06}s` }">
          <circle r="4.5" fill="#f1f7fd" />
          <circle r="1.8" cx="-4.5" cy="3.5" fill="#8ea3c4" />
          <circle r="1.8" cx="4.5" cy="3.5" fill="#8ea3c4" />
        </g>
        <text y="128" text-anchor="middle" class="lens-t">H₂O</text>
      </g>
      <line x1="470" y1="205" x2="652" y2="150" stroke="rgba(230,207,154,.5)" stroke-width="1"
            :style="{ opacity: step === 2 ? 1 : 0, transition: 'opacity 1s' }" />
    </svg>

    <div class="caption">
      <Transition name="cap" mode="out-in">
        <span :key="step" class="kw">{{ cap }}</span>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.scene { position: relative; width: 100%; height: 100%; }
.svg { width: 100%; height: 100%; overflow: hidden; border-radius: 18px; }
.fo { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.droplet { transition: opacity .8s, transform 1.2s cubic-bezier(.3,1.4,.5,1); transform-box: fill-box; transform-origin: center; }
.vapor {
  fill: #e6f1fc;
  animation: vapor 2.2s ease-in infinite;
}
@keyframes vapor {
  0% { transform: translate(var(--dx), var(--dy)); opacity: 0; }
  20% { opacity: .9; }
  85% { opacity: .9; }
  100% { transform: translate(calc(var(--dx) * 0.25), calc(var(--dy) * 0.25)); opacity: 0; }
}
.speed {
  stroke: rgba(207,227,245,.25);
  stroke-width: 1;
  stroke-linecap: round;
  animation: speed 1s linear infinite;
}
@keyframes speed { from { transform: translateY(460px); } to { transform: translateY(-80px); } }
.bands { animation: bands 9s linear infinite; }
@keyframes bands { from { transform: translateY(0); } to { transform: translateY(-560px); } }
.band-line { stroke: rgba(207,227,245,.22); stroke-width: 1; }
.band-t { fill: #e6cf9a; font-size: 15px; font-family: 'Shippori Mincho', serif; letter-spacing: .08em; }
.band-h { fill: #8ea3c4; font-size: 13px; letter-spacing: .1em; }
.cloud-g { animation: breathe 9s ease-in-out infinite alternate; }
@keyframes breathe { from { transform: translate(-6px, 2px); } to { transform: translate(6px, -3px); } }
.dust-ring { fill: none; stroke: #e6cf9a; stroke-width: .8; opacity: .7; animation: pulse 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes pulse { 0%, 100% { transform: scale(.7); opacity: .8; } 50% { transform: scale(1.4); opacity: .1; } }
.lattice line { stroke: rgba(207,227,245,.45); stroke-width: .8; }
.lattice { opacity: 0; transition: opacity 1s 1.6s; }
.lattice.on { opacity: 1; }
.mol { transition: transform 1.2s cubic-bezier(.3,1.3,.5,1); }
.lens-t { fill: #8ea3c4; font-size: 14px; letter-spacing: .1em; }
.caption {
  position: absolute; left: 0; right: 0; bottom: -6px;
  display: flex; align-items: center; justify-content: center; gap: 14px;
  font-size: 1.6rem;
}
.cap-enter-active, .cap-leave-active { transition: all .45s ease; }
.cap-enter-from { opacity: 0; transform: translateY(8px); filter: blur(4px); }
.cap-leave-to { opacity: 0; transform: translateY(-8px); filter: blur(4px); }
</style>
