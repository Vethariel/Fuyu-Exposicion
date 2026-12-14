<script setup lang="ts">
// El experimento de Nakaya (1936): cristal artificial sobre un pelo de conejo,
// y el "diagrama de Nakaya": la temperatura y el vapor deciden la forma.
import { useSlideContext } from '@slidev/client'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { FlakeKind } from '../utils/flake'
import Flake from './Flake.vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

// crecimiento del primer cristal artificial
const g = ref(0)
let raf = 0
let last = 0
function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const tg = step.value >= 2 ? 1 : 0
  g.value += (tg - g.value) * Math.min(1, dt * (tg ? 0.45 : 3))
  raf = requestAnimationFrame(tick)
}

// recorrido por el diagrama de Nakaya
interface Stop { t: number, v: number, kind: FlakeKind, label: string }
const stops: Stop[] = [
  { t: -2, v: 0.35, kind: 'plate', label: '板状' },
  { t: -6, v: 0.8, kind: 'needle', label: '針状' },
  { t: -7, v: 0.25, kind: 'column', label: '角柱' },
  { t: -13, v: 0.25, kind: 'plate', label: '板状' },
  { t: -13, v: 0.55, kind: 'sector', label: '扇形' },
  { t: -15, v: 0.85, kind: 'dendrite', label: '樹枝状' },
  { t: -25, v: 0.5, kind: 'column', label: '角柱' },
]
const si = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
watch(step, (s) => {
  clearInterval(timer)
  if (s >= 3) {
    si.value = 0
    timer = setInterval(() => si.value = (si.value + 1) % stops.length, 2000)
  }
}, { immediate: true })

onMounted(() => {
  last = performance.now()
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearInterval(timer)
})

const cur = computed(() => stops[si.value])
const kind = computed<FlakeKind>(() => step.value >= 3 ? cur.value.kind : 'stellarPlate')
// coordenadas del diagrama (0℃ a −30℃ en x, vapor en y)
const dx = (t: number) => 30 + (-t / 30) * 300
const dy = (v: number) => 200 - v * 170
const cells: { t0: number, t1: number, v0: number, v1: number, kind: FlakeKind }[] = [
  { t0: 0, t1: -4, v0: 0, v1: 1, kind: 'plate' },
  { t0: -4, t1: -10, v0: 0.5, v1: 1, kind: 'needle' },
  { t0: -4, t1: -10, v0: 0, v1: 0.5, kind: 'column' },
  { t0: -10, t1: -22, v0: 0.7, v1: 1, kind: 'dendrite' },
  { t0: -10, t1: -22, v0: 0.4, v1: 0.7, kind: 'sector' },
  { t0: -10, t1: -22, v0: 0, v1: 0.4, kind: 'plate' },
  { t0: -22, t1: -30, v0: 0, v1: 1, kind: 'column' },
]
const vapor = Array.from({ length: 22 }, (_, i) => ({ x: 120 + ((i * 41) % 100), d: (i * 0.29) % 3 }))
</script>

<template>
  <div class="lab">
    <!-- aparato -->
    <div class="apparatus">
      <svg viewBox="0 0 340 420" class="svg">
        <defs>
          <linearGradient id="temp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9cc8f0" stop-opacity="0.22" />
            <stop offset="70%" stop-color="#9cc8f0" stop-opacity="0.04" />
            <stop offset="100%" stop-color="#e6cf9a" stop-opacity="0.16" />
          </linearGradient>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9cc8f0" stop-opacity=".45" />
            <stop offset="100%" stop-color="#9cc8f0" stop-opacity=".12" />
          </linearGradient>
        </defs>
        <!-- cilindro de vidrio -->
        <rect x="95" y="46" width="150" height="322" rx="10" fill="url(#temp)" stroke="rgba(207,227,245,.75)" stroke-width="1" />
        <line x1="108" y1="62" x2="108" y2="350" stroke="rgba(255,255,255,.35)" stroke-width="1" />
        <line x1="114" y1="62" x2="114" y2="200" stroke="rgba(255,255,255,.15)" stroke-width="1" />
        <!-- tapa fría -->
        <line x1="82" y1="40" x2="258" y2="40" stroke="#cfe3f5" stroke-width="1.5" />
        <line x1="90" y1="34" x2="250" y2="34" stroke="rgba(207,227,245,.4)" stroke-width="1" />
        <text x="170" y="22" text-anchor="middle" class="lbl">低温</text>
        <!-- agua y calor -->
        <path d="M96 332 Q170 322 244 332 L244 360 Q244 367 236 367 L104 367 Q96 367 96 360 Z" fill="url(#water)" />
        <path d="M96 332 Q170 322 244 332" stroke="#cfe3f5" stroke-width="1" fill="none" />
        <line x1="110" y1="382" x2="230" y2="382" stroke="#e6cf9a" stroke-width="1.5" class="heater" />
        <text x="170" y="408" text-anchor="middle" class="lbl">水</text>
        <!-- vapor que sube -->
        <g :style="{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 1.2s' }">
          <circle v-for="(v, i) in vapor" :key="i" :cx="v.x" cy="326" r="1.5" class="vap"
                  :style="{ animationDelay: `${v.d}s`, '--sx': `${(170 - v.x) * 0.8}px` }" />
        </g>
        <!-- pelo de conejo -->
        <path d="M170 41 C172 90, 166 130, 170 170" stroke="#efe6d8" stroke-width=".8" fill="none" />
        <g transform="translate(262 112)">
          <line x1="0" y1="0" x2="-84" y2="40" stroke="rgba(230,207,154,.6)" stroke-width=".8" />
          <circle cx="0" cy="0" r="1.8" fill="#e6cf9a" />
          <text x="8" y="5" class="lbl" text-anchor="start">ウサギの毛</text>
        </g>
      </svg>
      <!-- cristal en la punta del pelo -->
      <div class="crystal">
        <Transition name="morph">
          <Flake :key="kind + (step >= 3 ? si : 'g')" :kind="kind" :seed="23" :g="step >= 3 ? 1 : g" :size="120" />
        </Transition>
      </div>
    </div>

    <!-- lado derecho -->
    <div class="side">
      <Transition name="swap" mode="out-in">
        <div v-if="step < 3" key="card" class="card">
          <div class="role">物理学者</div>
          <div class="name mincho">中谷宇吉郎</div>
          <div class="years">1900 — 1962</div>
          <div class="year mincho" :class="{ on: step >= 2 }">
            <span class="big">1936</span>
            <span class="kw">人工雪</span>
          </div>
        </div>
        <div v-else key="diagram" class="diagram">
          <svg viewBox="0 0 350 250" class="dsvg">
            <rect v-for="(c, i) in cells" :key="i"
                  :x="dx(c.t0)" :y="dy(c.v1)" :width="dx(c.t1) - dx(c.t0)" :height="dy(c.v0) - dy(c.v1)"
                  class="cell" :class="{ hot: cur.kind === c.kind && cur.t <= c.t0 && cur.t >= c.t1 && cur.v >= c.v0 && cur.v <= c.v1 }" />
            <line x1="30" y1="200" x2="335" y2="200" class="axis" />
            <line x1="30" y1="200" x2="30" y2="20" class="axis" />
            <text v-for="t in [0, -10, -20, -30]" :key="t" :x="dx(t)" y="218" text-anchor="middle" class="tick">{{ String(t).replace('-', '−') }}℃</text>
            <text x="182" y="242" text-anchor="middle" class="tick axis-l">気温</text>
            <text x="14" y="110" text-anchor="middle" class="tick axis-l" transform="rotate(-90 14 110)">水蒸気</text>
            <circle :cx="dx(cur.t)" :cy="dy(cur.v)" r="12" class="probe-ring" />
            <circle :cx="dx(cur.t)" :cy="dy(cur.v)" r="4" class="probe" />
          </svg>
          <div class="readout">
            <Transition name="swap" mode="out-in"><span :key="si" class="kw">{{ cur.label }}</span></Transition>
            <span class="temp">{{ String(cur.t).replace('-', '−') }}℃</span>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.lab { display: flex; gap: 40px; height: 100%; align-items: center; }
.apparatus { position: relative; width: 340px; height: 420px; flex: none; }
.svg { width: 100%; height: 100%; overflow: visible; }
.lbl { fill: #8ea3c4; font-size: 13px; letter-spacing: .15em; }
.heater { filter: drop-shadow(0 0 4px #e6cf9a); animation: glow 2s ease-in-out infinite alternate; }
@keyframes glow { from { opacity: .5; } to { opacity: 1; } }
.vap { fill: rgba(230,241,252,.9); animation: rise 3s ease-out infinite; }
@keyframes rise {
  0% { transform: translate(0, 0); opacity: 0; }
  15% { opacity: .9; }
  100% { transform: translate(var(--sx), -160px); opacity: 0; }
}
.crystal { position: absolute; left: 170px; top: 170px; width: 0; height: 0; }
.crystal > * { position: absolute; left: -60px; top: -60px; }
.morph-enter-active, .morph-leave-active { transition: opacity 1s ease, transform 1s ease, filter 1s ease; }
.morph-enter-from { opacity: 0; transform: scale(.7) rotate(-30deg); filter: blur(5px); }
.morph-leave-to { opacity: 0; transform: scale(1.2) rotate(30deg); filter: blur(5px); }
.side { flex: 1; }
.card .role { color: #8ea3c4; letter-spacing: .3em; font-size: .95rem; }
.card .name { font-size: 3.2rem; font-weight: 500; letter-spacing: .25em; margin: 10px 0 6px; }
.card .years { color: #8ea3c4; letter-spacing: .2em; font-size: .95rem; }
.card .year { margin-top: 44px; display: flex; align-items: baseline; gap: 22px; opacity: 0; transform: translateY(8px); transition: all 1.2s 1s; }
.card .year.on { opacity: 1; transform: none; }
.card .year .big { font-size: 3rem; color: #e6cf9a; letter-spacing: .08em; }
.card .year .kw { font-size: 1.4rem; }
.diagram { display: flex; flex-direction: column; gap: 10px; }
.dsvg { width: 100%; max-width: 430px; }
.cell { fill: rgba(207,227,245,.03); stroke: rgba(207,227,245,.18); stroke-width: .8; transition: fill .8s, stroke .8s; }
.cell.hot { fill: rgba(230,207,154,.12); stroke: rgba(230,207,154,.7); }
.axis { stroke: rgba(207,227,245,.7); stroke-width: 1; }
.tick { fill: #8ea3c4; font-size: 11px; letter-spacing: .05em; }
.axis-l { letter-spacing: .3em; }
.probe { fill: #e6cf9a; filter: drop-shadow(0 0 4px #e6cf9a); transition: cx 1.2s cubic-bezier(.5,0,.3,1), cy 1.2s cubic-bezier(.5,0,.3,1); }
.probe-ring { fill: none; stroke: rgba(230,207,154,.5); stroke-width: .8; transition: cx 1.2s cubic-bezier(.5,0,.3,1), cy 1.2s cubic-bezier(.5,0,.3,1); }
.readout { display: flex; gap: 22px; align-items: baseline; font-size: 1.6rem; padding-left: 30px; }
.readout .temp { font-size: 1rem; color: #8ea3c4; letter-spacing: .1em; }
.swap-enter-active, .swap-leave-active { transition: all .6s ease; }
.swap-enter-from, .swap-leave-to { opacity: 0; filter: blur(4px); transform: translateY(6px); }
</style>
