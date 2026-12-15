<script setup lang="ts">
// Nevada suave de fondo (para el cierre).
// Slidev precarga las diapositivas ocultas (tamaño 0×0): por eso el tamaño se mide
// en cada cuadro y los copos se crean solo cuando la diapositiva ya se ve.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { makeSprites } from '../utils/flake'

const props = withDefaults(defineProps<{ count?: number }>(), { count: 70 })
const canvas = ref<HTMLCanvasElement>()
let raf = 0
let sprites: HTMLCanvasElement[] = []

interface P { x: number, y: number, s: number, v: number, a: number, ph: number, r: number, img: number }

onMounted(() => {
  const c = canvas.value!
  sprites = makeSprites(14, 96)
  const ctx = c.getContext('2d')!
  let parts: P[] = []
  let W = 0
  let H = 0
  let last = performance.now()

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const w = c.offsetWidth
    const h = c.offsetHeight
    // oculta (precargada): no dibujar nada todavía
    if (!w || !h)
      return
    if (!parts.length) {
      parts = Array.from({ length: props.count }, () => {
        const d = Math.random() ** 1.5
        return { x: Math.random() * w, y: Math.random() * h, s: 5 + d * 30, v: 12 + d * 40, a: 0.35 + d * 0.6, ph: Math.random() * 6, r: Math.random() * 6, img: Math.floor(Math.random() * sprites.length) }
      })
    }
    else if (w !== W || h !== H) {
      // si cambia el tamaño, reubicar proporcionalmente
      for (const p of parts) {
        p.x *= w / W
        p.y *= h / H
      }
    }
    W = w
    H = h

    const rect = c.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    const pw = Math.round(rect.width * dpr)
    const ph = Math.round(rect.height * dpr)
    if (c.width !== pw || c.height !== ph) {
      c.width = pw
      c.height = ph
    }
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
