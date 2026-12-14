<script setup lang="ts">
// Capa global: una ráfaga de copos en el viento cuando la transición es "wind".
import { useNav } from '@slidev/client'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { makeSprites } from './utils/flake'

const { currentSlideNo, slides, isPrintMode } = useNav()
const canvas = ref<HTMLCanvasElement>()

interface P { x: number, y: number, vx: number, amp: number, f: number, ph: number, r: number, vr: number, s: number, a: number, img: number, lift: number }

let sprites: HTMLCanvasElement[] = []
let parts: P[] = []
let raf = 0
let t0 = 0
let dir = 1
let W = 980
let H = 552

function resize() {
  const c = canvas.value
  if (!c)
    return
  W = c.offsetWidth || 980
  H = c.offsetHeight || 552
  const rect = c.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1
  c.width = Math.max(1, Math.round(rect.width * dpr))
  c.height = Math.max(1, Math.round(rect.height * dpr))
}

function gust(direction: number) {
  if (!canvas.value)
    return
  if (!sprites.length)
    sprites = makeSprites(18, 128)
  resize()
  dir = direction >= 0 ? 1 : -1
  parts = []
  const N = 190
  for (let i = 0; i < N; i++) {
    const depth = Math.random() ** 1.3 // la mayoría lejos, algunos muy cerca
    parts.push({
      x: -W * 1.65 * Math.random() - 40,
      y: H * (Math.random() * 1.3 - 0.15),
      vx: W * (1.0 + Math.random() * 0.5 + depth * 0.25),
      amp: 18 + Math.random() * 60,
      f: 2 + Math.random() * 4,
      ph: Math.random() * Math.PI * 2,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 7,
      s: 12 + depth * 95,
      a: 0.55 + depth * 0.45,
      img: Math.floor(Math.random() * sprites.length),
      lift: -10 - Math.random() * 40,
    })
  }
  cancelAnimationFrame(raf)
  F = 0
  lastT = 0
  t0 = performance.now()
  raf = requestAnimationFrame(frame)
}

// Perfil del viento: una ráfaga suave que crece, se calma y luego
// retrocede despacio (sin cambios bruscos de dirección).
function wind(t: number) {
  const gustV = 1.7 * Math.exp(-(((t - 0.6) / 0.42) ** 2))
  const back = 0.13 * smooth(0.8, 1.7, t)
  return gustV - back
}
function smooth(a: number, b: number, x: number) {
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return k * k * (3 - 2 * k)
}

let F = 0
let lastT = 0
const END = 3.2

function frame(now: number) {
  const c = canvas.value
  if (!c)
    return
  const ctx = c.getContext('2d')!
  const t = (now - t0) / 1000
  const dt = Math.min(0.05, t - lastT)
  lastT = t
  F += wind(t) * dt
  const k = c.width / W
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, c.width, c.height)
  ctx.setTransform(dir * k, 0, 0, k, dir > 0 ? 0 : c.width, 0)

  const fade = 1 - smooth(1.2, END, t)
  const calm = smooth(0.9, 2.2, t)
  for (const p of parts) {
    const x = p.x + p.vx * F
    const y = p.y + Math.sin(t * p.f + p.ph) * p.amp * (1 - calm * 0.6) + p.lift * Math.min(t, 1) + 22 * calm * (t - 0.9)
    if (x > W + 80 || x < -80 || y > H + 80)
      continue
    ctx.save()
    ctx.globalAlpha = p.a * fade
    ctx.translate(x, y)
    ctx.rotate(p.r + p.vr * F * 0.6)
    ctx.scale(1, 0.6 + 0.4 * Math.abs(Math.cos(F * p.f * 0.5 + p.ph)))
    ctx.drawImage(sprites[p.img], -p.s / 2, -p.s / 2, p.s, p.s)
    ctx.restore()
  }
  if (t < END)
    raf = requestAnimationFrame(frame)
  else
    ctx.clearRect(0, 0, c.width, c.height)
}

function transitionOf(no: number) {
  return slides.value[no - 1]?.meta?.transition
}

watch(currentSlideNo, (n, o) => {
  if (isPrintMode.value || n === o)
    return
  // Slidev usa la transición de la diapositiva que se deja al avanzar,
  // y la de la diapositiva actual al retroceder.
  const tr = n > o ? transitionOf(n - 1) : transitionOf(n)
  const name = typeof tr === 'string' ? tr : tr?.name
  if (name === 'wind')
    gust(n > o ? 1 : -1)
})

onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvas" class="wind-layer" />
</template>

<style scoped>
.wind-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 100;
}
</style>
