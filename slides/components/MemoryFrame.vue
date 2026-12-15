<script setup lang="ts">
// 思い出: una foto antigua que se revela poco a poco, con un copo de papel adentro.
import Flake from './Flake.vue'
</script>

<template>
  <div class="memory">
    <div class="photo">
      <svg viewBox="0 0 240 290" class="frame">
        <rect x="1" y="1" width="238" height="288" class="border" />
        <rect x="16" y="16" width="208" height="208" class="window" />
        <line x1="70" y1="256" x2="170" y2="256" class="caption-line" />
      </svg>
      <div class="inside">
        <div class="develop">
          <Flake kind="fern" :seed="44" :size="150" color="#f1f7fd" />
        </div>
      </div>
    </div>
    <div class="word mincho">思い出</div>
  </div>
</template>

<style scoped>
.memory { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; }
.photo {
  position: relative; width: 240px; height: 290px;
  transform: rotate(-4deg);
  opacity: 0; animation: drop 1.6s .3s cubic-bezier(.2, .8, .2, 1) forwards;
  filter: drop-shadow(0 0 14px rgba(230, 207, 154, .18));
}
.frame { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.border { fill: rgba(241, 247, 253, .04); stroke: rgba(241, 247, 253, .8); stroke-width: 1; }
.window { fill: rgba(230, 207, 154, .06); stroke: rgba(230, 207, 154, .5); stroke-width: .8; }
.caption-line { stroke: rgba(230, 207, 154, .5); stroke-width: .8; }
.inside { position: absolute; left: 16px; top: 16px; width: 208px; height: 208px; display: grid; place-items: center; overflow: hidden; }
/* la "foto" se revela: de sobreexpuesta y borrosa a nítida, con tono cálido */
.develop {
  opacity: 0; filter: blur(10px) brightness(2.2) sepia(.6);
  animation: develop 3.2s 1.2s ease-out forwards;
}
@keyframes develop {
  0% { opacity: 0; filter: blur(10px) brightness(2.2) sepia(.6); }
  30% { opacity: .8; }
  100% { opacity: 1; filter: blur(0) brightness(1) sepia(.25); }
}
@keyframes drop {
  from { opacity: 0; transform: rotate(-10deg) translateY(-20px); }
  to { opacity: 1; transform: rotate(-4deg) translateY(0); }
}
.word {
  font-size: 2.4rem; letter-spacing: .5em; padding-left: .5em;
  opacity: 0; animation: ink 1.8s 2.6s forwards;
}
@keyframes ink { from { opacity: 0; filter: blur(6px); } to { opacity: 1; filter: blur(0); } }
</style>
