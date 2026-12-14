<script setup lang="ts">
// Copo de papel: doblar → cortar → desdoblar (frases 9–12).
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $clicks } = useSlideContext()
const step = computed(() => $clicks.value)

const R = 175
const p = (r: number, deg: number) => {
  const a = deg * Math.PI / 180
  return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`
}
const pc = (r: number, deg: number) => {
  const a = deg * Math.PI / 180
  return { cx: Math.cos(a) * r, cy: Math.sin(a) * r }
}
const wedge = `M0,0 L${p(R, 0)} A${R},${R} 0 0 1 ${p(R, 30)} Z`
const cuts = [
  [p(55, 30), p(92, 30), p(76, 19)],
  [p(118, 30), p(158, 30), p(134, 20)],
  [p(180, 4), p(180, 26), p(142, 15)],
  [p(70, 8), p(86, 12), p(70, 17), p(54, 12)],
  [p(132, 0), p(166, 0), p(150, 8)],
  [p(96, 10), p(112, 14), p(100, 18)],
].map(pts => pts.join(' '))
const holes = [{ ...pc(102, 0), r: 11 }, { ...pc(36, 0), r: 7 }, { ...pc(150, 30), r: 6 }]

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
        <mask id="cutmask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="400" height="400">
          <rect x="-200" y="-200" width="400" height="400" fill="white" />
          <g :style="{ opacity: step >= 2 ? 1 : 0, transition: 'opacity .4s 1.4s' }">
            <polygon v-for="(c, i) in cuts" :key="i" :points="c" fill="black" />
            <circle v-for="(h, i) in holes" :key="`h${i}`" :cx="h.cx" :cy="h.cy" :r="h.r" fill="black" />
          </g>
        </mask>
      </defs>

      <!-- hoja cuadrada -->
      <g class="sheet" :style="{ opacity: step === 0 ? 1 : 0 }">
        <rect x="-150" y="-150" width="300" height="300" fill="rgba(241,247,253,.92)" stroke="#fff" stroke-width=".8" />
        <g stroke="rgba(142,163,196,.7)" stroke-dasharray="3 5" stroke-width=".8">
          <line x1="-150" y1="-150" x2="150" y2="150" />
          <line x1="150" y1="-150" x2="-150" y2="150" />
          <line x1="0" y1="-150" x2="0" y2="150" />
        </g>
      </g>

      <g class="zoom">
      <!-- cuña (12 capas) que se desdobla -->
      <g class="flower" :style="{ opacity: step >= 1 ? 1 : 0 }">
        <g v-for="(c, i) in copies" :key="i" class="copy"
           :style="{ transform: tf(c), transitionDelay: step >= 3 ? `${c.delay}s` : '0s' }">
          <path :d="wedge" mask="url(#cutmask)" class="w" :class="{ odd: c.mirror }" />
        </g>
      </g>

      <!-- guías de corte y tijeras -->
      <g v-if="step === 2" class="guides">
        <polygon v-for="(c, i) in cuts" :key="i" :points="c" class="guide" pathLength="1" :style="{ animationDelay: `${i * 0.18}s` }" />
        <circle v-for="(h, i) in holes" :key="`h${i}`" :cx="h.cx" :cy="h.cy" :r="h.r" class="guide" pathLength="1" :style="{ animationDelay: `${0.3 + i * 0.18}s` }" />
      </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.paper { width: 100%; height: 100%; }
.svg { width: 100%; height: 100%; overflow: visible; }
.sheet { transition: opacity .6s; }
.flower { transition: opacity .6s .2s; }
.zoom { transition: transform .9s ease; }
.s3 .flower { animation: spin 40s linear 2.5s infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.copy { transition: transform 1.3s cubic-bezier(.45,.05,.2,1); }
.w { fill: rgba(241,247,253,.93); stroke: rgba(255,255,255,.9); stroke-width: .6; }
.w.odd { fill: rgba(226,237,249,.93); }
.flower { filter: drop-shadow(0 0 14px rgba(190,220,250,.35)); }
.s1 .zoom, .s2 .zoom { transform: translate(-150px, -75px) scale(1.7); }
.guide { fill: none; stroke: #e6cf9a; stroke-width: 1; stroke-dasharray: 1; stroke-dashoffset: 1; animation: trace .9s ease-in-out forwards; }
@keyframes trace { to { stroke-dashoffset: 0; } }
</style>
