<script setup lang="ts">
// Nevada suave de fondo (para el cierre).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { makeSprites } from '../utils/flake'

const props = withDefaults(defineProps<{ count?: number }>(), { count: 70 })
const canvas = ref<HTMLCanvasElement>()
let raf = 0
let sprites: HTMLCanvasElement[] = []

onMounted(() => {
  const c = canvas.value!
  sprites = makeSprites(14, 96)
  const W = c.offsetWidth
  const H = c.offsetHeight
  const parts = Array.from({ length: props.count }, () => {
    const d = Math.random() ** 1.5
    return { x: Math.random() * W, y: Math.random() * H, s: 5 + d * 30, v: 12 + d * 40, a: 0.35 + d * 0.6, ph: Math.random() * 6, r: Math.random() * 6, img: Math.floor(Math.random() * 14) }
  })
  const ctx = c.getContext('2d')!
  let last = performance.now()
  const frame = (now: number) => {
    const rect = c.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    const pw = Math.round(rect.width * dpr)
    const ph = Math.round(rect.height * dpr)
    if (c.width !== pw || c.height !== ph) {
      c.width = pw
      c.height = ph
    }
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const k = c.width / W
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, c.width, c.height)
    ctx.setTransform(k, 0, 0, k, 0, 0)
    for (const p of parts) {
      p.y += p.v * dt
      p.ph += dt
      p.r += dt * 0.4
      if (p.y > H + 30) {
        p.y = -30
        p.x = Math.random() * W
      }
      ctx.save()
      ctx.globalAlpha = p.a
      ctx.translate(p.x + Math.sin(p.ph) * 14, p.y)
      ctx.rotate(p.r)
      ctx.drawImage(sprites[p.img], -p.s / 2, -p.s / 2, p.s, p.s)
      ctx.restore()
    }
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <canvas ref="canvas" class="gentle" />
</template>

<style scoped>
.gentle { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
