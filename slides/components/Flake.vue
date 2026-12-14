<script setup lang="ts">
import { computed } from 'vue'
import { type FlakeKind, makeFlake } from '../utils/flake'

const props = withDefaults(defineProps<{
  kind?: FlakeKind
  seed?: number
  g?: number
  size?: number | string
  color?: string
  /** anima el trazo como si se dibujara */
  draw?: boolean
  glow?: boolean
}>(), { kind: 'dendrite', seed: 7, g: 1, size: 120, color: '#ffffff', draw: false, glow: true })

const flake = computed(() => makeFlake(props.kind, props.seed, props.g))
const len = (s: { x1: number, y1: number, x2: number, y2: number }) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1) + 0.01
const pts = (p: number[]) => p.map(v => v.toFixed(4)).join(' ')
const px = computed(() => typeof props.size === 'number' ? `${props.size}px` : props.size)
</script>

<template>
  <svg
    viewBox="-1.12 -1.12 2.24 2.24"
    :width="px" :height="px"
    class="flake" :class="{ draw, glow }"
    :style="{ '--c': color }"
  >
    <polygon v-for="(p, i) in flake.fills" :key="`f${i}`" :points="pts(p)" class="fill" />
    <line
      v-for="(s, i) in flake.segs" :key="`s${i}`"
      :x1="s.x1" :y1="s.y1" :x2="s.x2" :y2="s.y2"
      :stroke-width="s.w"
      :style="draw ? { animationDelay: `${0.9 + Math.hypot(s.x1, s.y1) * 1.8}s`, strokeDasharray: len(s), strokeDashoffset: len(s) } : undefined"
    />
    <polyline
      v-for="(p, i) in flake.polys" :key="`p${i}`"
      :points="pts(p.length > 4 ? [...p, p[0], p[1]] : p)" class="poly"
      pathLength="1"
    />
  </svg>
</template>

<style scoped>
.flake { overflow: visible; }
.flake line, .flake .poly {
  stroke: var(--c);
  stroke-linecap: round;
  fill: none;
}
.flake .poly { stroke-width: 0.02; }
.flake .fill { fill: var(--c); opacity: 0.45; }
.flake.glow { filter: drop-shadow(0 0 6px rgba(190, 225, 255, 0.85)); }
.flake.draw line {
  animation: draw 1.2s cubic-bezier(.3,.7,.3,1) forwards;
}
.flake.draw .fill { opacity: 0; animation: fillin 1.2s 3s ease forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@keyframes fillin { to { opacity: 0.45; } }
</style>
