<script setup lang="ts">
// 工作 = 紙 + はさみ + のり : tres materiales que convergen en la palabra.
const items = [
  { x: 150, label: '紙' },
  { x: 350, label: 'はさみ' },
  { x: 550, label: 'のり' },
]
</script>

<template>
  <div class="kousaku">
    <div class="word">
      <div class="ruby">こうさく</div>
      <div class="kanji mincho">工作</div>
    </div>

    <svg viewBox="0 0 700 290" class="diagram">
      <!-- líneas que convergen en la palabra -->
      <path v-for="(it, i) in items" :key="`l${i}`"
            :d="`M${it.x},170 C${it.x},95 350,110 350,18`"
            pathLength="1" class="link" :style="{ animationDelay: `${1.6 + i * 0.25}s` }" />
      <circle cx="350" cy="18" r="3" class="node" />

      <!-- íconos -->
      <g v-for="(it, i) in items" :key="`i${i}`" :transform="`translate(${it.x} 220)`">
       <g class="item" :style="{ animationDelay: `${0.5 + i * 0.3}s` }">
        <circle r="46" class="ring" />
        <!-- 紙 -->
        <g v-if="i === 0">
          <path d="M-20,-26 L10,-26 L20,-16 L20,26 L-20,26 Z" class="stroke" />
          <path d="M10,-26 L10,-16 L20,-16" class="stroke thin" />
          <line x1="-12" y1="-6" x2="12" y2="-6" class="stroke faint" />
          <line x1="-12" y1="4" x2="12" y2="4" class="stroke faint" />
          <line x1="-12" y1="14" x2="4" y2="14" class="stroke faint" />
        </g>
        <!-- はさみ -->
        <g v-else-if="i === 1">
          <line x1="-6" y1="12" x2="14" y2="-30" class="stroke" />
          <line x1="6" y1="12" x2="-14" y2="-30" class="stroke" />
          <circle cx="-10" cy="19" r="8" class="stroke" />
          <circle cx="10" cy="19" r="8" class="stroke" />
          <circle cx="0" cy="-1" r="2" class="gold" />
        </g>
        <!-- のり -->
        <g v-else>
          <rect x="-11" y="-12" width="22" height="40" rx="3" class="stroke" />
          <rect x="-11" y="-32" width="22" height="16" rx="3" class="stroke" />
          <line x1="-11" y1="0" x2="11" y2="0" class="stroke thin" />
          <circle cx="0" cy="14" r="3" class="gold" />
        </g>
        <text y="72" text-anchor="middle" class="label">{{ it.label }}</text>
       </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.kousaku { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.word { text-align: center; opacity: 0; animation: appear 1.6s .2s forwards; }
.ruby { font-size: 1.1rem; letter-spacing: .6em; padding-left: .6em; color: var(--dim); }
.kanji {
  font-size: 5.2rem; letter-spacing: .3em; padding-left: .3em; line-height: 1.2;
  text-shadow: 0 0 24px rgba(230, 207, 154, .35);
  animation: glow 2s 2.4s ease-in-out forwards;
}
.diagram { width: 640px; overflow: visible; margin-top: -6px; filter: drop-shadow(0 0 5px rgba(190, 220, 250, .3)); }
.link {
  fill: none; stroke: var(--gold); stroke-width: 1;
  stroke-dasharray: 1; stroke-dashoffset: 1;
  animation: draw 1.2s cubic-bezier(.4, 0, .2, 1) forwards;
}
.node { fill: var(--gold); opacity: 0; animation: appear .6s 2.6s forwards; }
.item { opacity: 0; animation: rise 1.2s cubic-bezier(.2, .8, .2, 1) forwards; }
.ring { fill: none; stroke: rgba(207, 227, 245, .55); stroke-width: .8; }
.stroke { fill: none; stroke: var(--frost); stroke-width: 1.2; stroke-linejoin: round; stroke-linecap: round; }
.stroke.thin { stroke-width: .8; opacity: .7; }
.stroke.faint { stroke-width: .8; opacity: .4; }
.gold { fill: var(--gold); }
.label { fill: var(--frost); font-family: 'Shippori Mincho', serif; font-size: 18px; letter-spacing: .2em; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@keyframes appear { from { opacity: 0; filter: blur(6px); } to { opacity: 1; filter: blur(0); } }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes glow { to { text-shadow: 0 0 30px rgba(230, 207, 154, .75); color: #fff8e8; } }
</style>
