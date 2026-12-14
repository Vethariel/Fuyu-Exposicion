---
theme: default
title: 冬のいちばん好きなもの
colorSchema: dark
fonts:
  provider: none
  sans: Zen Kaku Gothic New
  serif: Shippori Mincho
transition: flat
layout: none
drawings:
  enabled: false
---

<div class="cover-flat">
  <div class="moon" />
  <div class="cover-text">
    <h1 class="mincho">冬の<br>いちばん好きなもの</h1>
    <div class="rule" />
  </div>
</div>

<style>
.cover-flat { position: absolute; inset: 0; background: #0b1430; overflow: hidden; color: #f1f7fd; }
.cover-flat .moon {
  position: absolute; width: 150px; height: 150px; border-radius: 50%;
  right: 130px; top: 110px; background: #efe6d1;
  animation: rise 2s cubic-bezier(.2,.8,.2,1) both;
}
.cover-flat .cover-text { position: absolute; left: 96px; bottom: 120px; }
.cover-flat h1 { font-size: 3.2rem; line-height: 1.45; font-weight: 500; letter-spacing: .2em; margin: 0; }
.cover-flat .rule { width: 0; height: 1px; background: #e6cf9a; margin-top: 30px; animation: grow 1.8s .6s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes rise { from { transform: translateY(40px); opacity: 0; } }
@keyframes grow { to { width: 260px; } }
</style>

<!--
【1】みなさん、こんにちは。
（みなさん、こんにちは。）

【2】今日は、冬で私がいちばん好きなものについてお話しします。
（きょうは、ふゆで わたしが いちばん すきな ものに ついて おはなしします。）
-->

---
transition: flat
clicks: 2
---

<div class="h-full flex items-center justify-center">
  <div class="trio">
    <div class="item">
      <svg viewBox="-60 -60 120 120" class="ico">
        <circle r="56" class="ring" />
        <text y="15" text-anchor="middle" class="kanji">冬</text>
      </svg>
      <div class="word">好き</div>
    </div>
    <div class="item" :class="{ hidden: $clicks < 1 }">
      <svg viewBox="-60 -60 120 120" class="ico">
        <circle r="56" class="ring" />
        <rect x="-5" y="-32" width="10" height="44" rx="5" class="stroke" />
        <circle cy="20" r="10" class="stroke" />
        <circle cy="20" r="5.5" class="fill-gold" />
        <rect x="-1.6" y="-4" width="3.2" height="20" class="fill-gold mercury" />
        <line v-for="i in 4" :key="i" x1="9" :y1="-26 + i * 7" x2="14" :y2="-26 + i * 7" class="stroke thin" />
      </svg>
      <div class="word">苦手</div>
    </div>
    <div class="item" :class="{ hidden: $clicks < 2 }">
      <svg viewBox="-60 -60 120 120" class="ico">
        <circle r="56" class="ring" />
        <path d="M-32,0 Q0,-26 32,0 Q0,26 -32,0 Z" class="stroke" />
        <circle r="9" class="stroke" />
        <circle r="3.5" class="fill-gold pupil" />
        <text x="30" y="-22" text-anchor="middle" class="q">?</text>
      </svg>
      <div class="word">本物の雪</div>
    </div>
  </div>
</div>

<style>
.trio { display: flex; gap: 90px; }
.item { text-align: center; transition: all 1s cubic-bezier(.2,.8,.2,1); }
.item.hidden { opacity: 0; transform: translateY(14px); filter: blur(4px); }
.ico { width: 150px; height: 150px; overflow: visible; filter: drop-shadow(0 0 6px rgba(190,220,250,.35)); }
.ico .ring { fill: none; stroke: rgba(207,227,245,.6); stroke-width: .8; }
.ico .stroke { fill: none; stroke: #f1f7fd; stroke-width: 1.2; }
.ico .thin { stroke-width: .8; opacity: .6; }
.ico .fill-gold { fill: #e6cf9a; }
.ico .kanji { font-family: 'Shippori Mincho', serif; font-size: 44px; fill: #f1f7fd; }
.ico .q { font-family: 'Shippori Mincho', serif; font-size: 20px; fill: #e6cf9a; }
.mercury { transform-box: fill-box; transform-origin: bottom; animation: cold 3s ease-in-out infinite alternate; }
@keyframes cold { from { transform: scaleY(1); } to { transform: scaleY(.25); } }
.pupil { animation: look 4s ease-in-out infinite; }
@keyframes look { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(4px); } }
.word { margin-top: 26px; font-family: 'Shippori Mincho', serif; font-size: 1.7rem; letter-spacing: .25em; }
</style>

<!--
【3】まず、冬は私のいちばん好きな季節ですが、[click] 実は寒いのは苦手です。
（まず、ふゆは わたしの いちばん すきな きせつですが、じつは さむいのは にがてです。）

【4】[click] しかも、本物の雪を一度も見たことがありません。
（しかも、ほんものの ゆきを いちども みた ことが ありません。）
-->

---
transition: wind
---

<div class="absolute inset-0">
  <FlatLandscape />
  <div class="land-text">
    <div class="big mincho">別の世界</div>
    <div v-click class="small mincho">真っ白</div>
  </div>
</div>

<style>
.land-text { position: absolute; left: 70px; top: 60px; }
.land-text .big { font-size: 2.6rem; letter-spacing: .3em; opacity: 0; animation: fadein 1.6s 1.6s forwards; text-shadow: 0 0 18px rgba(10,19,48,.6); }
.land-text .small { font-size: 1.5rem; letter-spacing: .4em; margin-top: 14px; color: #e6cf9a; }
@keyframes fadein { from { opacity: 0; filter: blur(6px); } to { opacity: 1; filter: blur(0); } }
</style>

<!--
【5】それでも私が好きなのは、写真や映画で見る冬の景色が、まるで別の世界のように見えるからです。
（それでも わたしが すきなのは、しゃしんや えいがで みる ふゆの けしきが、まるで べつの せかいの ように みえる からです。）

【6】[click] 真っ白な景色は、本当にきれいだと思います。
（まっしろな けしきは、ほんとうに きれいだと おもいます。）

→ Al pasar a la siguiente diapositiva llega la primera ráfaga de copos.
-->

---
transition: wind
---

<div class="h-full flex items-center justify-center gap-20">
  <div class="reveal-flake">
    <Flake kind="dendrite" :seed="3" :size="340" draw />
  </div>
  <h1 class="reveal-title">雪の結晶</h1>
</div>

<style>
.reveal-flake { animation: slowspin 80s linear infinite; }
@keyframes slowspin { to { transform: rotate(360deg); } }
.reveal-title { font-size: 3.4rem !important; letter-spacing: .35em !important; opacity: 0; animation: appear 2s 2.6s forwards; }
@keyframes appear { from { opacity: 0; filter: blur(8px); } to { opacity: 1; filter: blur(0); } }
</style>

<!--
【7】そして、この景色を作っているのは、「雪の結晶」です。英語で言うと、スノーフレークです。
（そして、この けしきを つくって いるのは、「ゆきの けっしょう」です。えいごで いうと、スノーフレークです。）
-->

---
transition: wind
clicks: 3
---

<div class="h-full flex items-center gap-6">
  <div class="w-4/12 pl-6">
    <h1>工作</h1>
    <div class="steps">
      <div class="step" :class="{ on: $clicks >= 0 }">クリスマス</div>
      <div class="step" :class="{ on: $clicks >= 1 }">折る</div>
      <div class="step" :class="{ on: $clicks >= 2 }">切る</div>
      <div class="step" :class="{ on: $clicks >= 3 }">マンダラ</div>
    </div>
  </div>
  <div class="w-8/12 h-full">
    <PaperSnowflake />
  </div>
</div>

<style>
.steps { margin-top: 34px; display: flex; flex-direction: column; gap: 18px; font-family: 'Shippori Mincho', serif; font-size: 1.35rem; letter-spacing: .25em; }
.step { opacity: .15; transition: opacity .8s, transform .8s; position: relative; padding-left: 26px; }
.step::before { content: ''; position: absolute; left: 0; top: 50%; width: 12px; height: 1px; background: #e6cf9a; opacity: 0; transition: opacity .8s, width .8s; }
.step.on { opacity: 1; }
.step.on::before { opacity: 1; }
</style>

<!--
【8】雪を見たことはありませんが、雪の結晶には小さな思い出があります。
（ゆきを みた ことは ありませんが、ゆきの けっしょうには ちいさな おもいでが あります。）

【9】子どものころ、私は工作が好きでした。
（こどもの ころ、わたしは こうさくが すきでした。）

【10】その一つが、クリスマスに飾る雪の結晶を作ることでした。
（その ひとつが、クリスマスに かざる ゆきの けっしょうを つくる ことでした。）

【11】[click] 紙を何回も折って、[click] まわりをはさみで切ると、[click] 毎回とてもきれいな形ができました。
（かみを なんかいも おって、まわりを はさみで きると、まいかい とても きれいな かたちが できました。）

【12】まるでマンダラのようでした。
（まるで マンダラの ようでした。）
-->

---
transition: wind
---

<div class="h-full flex flex-col">
  <h1>さまざまな形</h1>
  <div class="grid-flakes">
    <div v-for="(k, i) in ['dendrite','sector','fern','plate','stellarPlate','column','dendrite','needle','sector','fern','stellarPlate','dendrite']" :key="i"
         class="gf" :style="{ animationDelay: `${0.4 + i * 0.14}s` }">
      <Flake :kind="k" :seed="60 + i * 7" :size="118" />
    </div>
  </div>
  <div v-click class="process"><span class="kw">できるまで</span></div>
</div>

<style>
.grid-flakes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 34px 6px; margin-top: 30px; justify-items: center; }
.gf { opacity: 0; animation: pop 1.4s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes pop { from { opacity: 0; transform: scale(.6) rotate(-40deg); filter: blur(6px); } to { opacity: 1; transform: none; filter: blur(0); } }
.process { margin-top: auto; font-size: 1.6rem; text-align: center; }
</style>

<!--
【13】雪の結晶でいちばん好きなのは、そのいろいろな形です。
（ゆきの けっしょうで いちばん すきなのは、その いろいろな かたちです。）

【14】[click] そして、その形ができるまでも、とても面白いのです。
（そして、その かたちが できるまでも、とても おもしろいのです。）
-->

---
transition: wind
clicks: 7
---

<div class="h-full pb-10">
  <SnowFormation />
</div>

<!--
【15】すべては雲の中から始まります。
（すべては くもの なかから はじまります。）

【16】[click] 小さなちりの粒のまわりで、水が凍るところからです。
（ちいさな ちりの つぶの まわりで、みずが こおる ところからです。）

【17】ちりは、家のほこりよりもずっと小さくて、目に見えないつぶです。
（ちりは、いえの ほこりよりも ずっと ちいさくて、めに みえない つぶです。）

【18】[click] 水が凍るとき、水の分子は六角形に並びます。
（みずが こおる とき、みずの ぶんしは ろっかくけいに ならびます。）

【19】[click] そのため、雪の結晶の多くは、六つの角や六本の枝を持った形をしています。
（その ため、ゆきの けっしょうの おおくは、むっつの かどや ろっぽんの えだを もった かたちを しています。）

【20】[click] その後、まわりの空気の中の水、水蒸気が、少しずつ結晶にくっついて氷になり、だんだん大きくなっていきます。
（その あと、まわりの くうきの なかの みず、すいじょうきが、すこしずつ けっしょうに くっついて こおりに なり、だんだん おおきく なって いきます。）

【21】[click] そして十分に重くなると、雲から落ち始めます。
（そして じゅうぶんに おもく なると、くもから おち はじめます。）

【22】[click] 落ちている間も、結晶は大きくなり続けます。
（おちて いる あいだも、けっしょうは おおきく なり つづけます。）

【23】気温や空気の中の水の、少しの違いで、一つ一つがまったく違う形になるのです。
（きおんや くうきの なかの みずの、すこしの ちがいで、ひとつひとつが まったく ちがう かたちに なるのです。）

【24】[click] さらに、結晶と結晶がくっついて、一つになることもあります。
（さらに、けっしょうと けっしょうが くっついて、ひとつに なる ことも あります。）
-->

---
transition: wind
clicks: 3
---

<div class="h-full flex flex-col">
  <h1>白</h1>
  <div class="flex-1 pb-10">
    <WhiteSnow />
  </div>
</div>

<!--
【25】地面に落ちると、結晶は重なって、そのきれいな形はこわれてしまいます。
（じめんに おちると、けっしょうは かさなって、その きれいな かたちは こわれて しまいます。）

【26】[click] それでも、結晶と結晶の間には、たくさんの空気が残ります。
（それでも、けっしょうと けっしょうの あいだには、たくさんの くうきが のこります。）

【27】[click] 結晶は、本当は透明です。[click] でも、光が結晶と結晶の間で何回もはね返るので、雪は白く見えるのです。
（けっしょうは、ほんとうは とうめいです。でも、ひかりが けっしょうと けっしょうの あいだで なんかいも はねかえるので、ゆきは しろく みえるのです。）

【28】そしてそれこそが、冬の景色をまるで別の世界のように見せているのです。
（そして それこそが、ふゆの けしきを まるで べつの せかいの ように みせて いるのです。）
-->

---
transition: wind
clicks: 3
---

<div class="h-full">
  <NakayaLab />
</div>

<!--
【29】最後に、一人の日本人の科学者を紹介したいと思います。
（さいごに、ひとりの にほんじんの かがくしゃを しょうかい したいと おもいます。）

【30】中谷宇吉郎という科学者です。
（なかや うきちろうと いう かがくしゃです。）

【31】[click] 彼は1936年に、実験で、[click] 世界で初めて雪の結晶を作りました。
（かれは せんきゅうひゃく さんじゅうろくねんに、じっけんで、せかいで はじめて ゆきの けっしょうを つくりました。）

【32】最初の結晶は、なんとウサギの毛の先にできたのです。
（さいしょの けっしょうは、なんと ウサギの けの さきに できたのです。）

【33】[click] そして、気温と空気の中の水の量で、結晶の形が変わることを見つけました。
（そして、きおんと くうきの なかの みずの りょうで、けっしょうの かたちが かわる ことを みつけました。）

Dato por si preguntan: 12 de marzo de 1936, Universidad de Hokkaido. Nakaya era físico (物理学者). La superficie irregular del pelo de conejo (ウサギの毛, se lee "usagi no ke") sirve de semilla para que crezca un solo cristal limpio.
-->

---
transition: wind
clicks: 1
---

<div class="h-full flex items-center justify-center gap-24">
  <div class="quote-wrap">
    <div class="tategaki mincho">
      <span v-for="(ch, i) in '雪は天から'" :key="i" class="ch" :style="{ animationDelay: `${0.6 + i * 0.16}s` }">{{ ch }}</span><br>
      <span v-for="(ch, i) in '送られた手紙である'" :key="`b${i}`" class="ch" :style="{ animationDelay: `${1.4 + i * 0.16}s` }">{{ ch }}</span>
    </div>
    <div class="sign mincho">中谷宇吉郎</div>
  </div>
  <div class="letter-side">
    <svg viewBox="-130 -170 260 320" class="envelope">
      <rect x="-110" y="-10" width="220" height="140" class="env" />
      <polyline points="-110,130 0,55 110,130" class="env thin" />
      <polyline points="-110,-10 0,70 110,-10" class="env flap" />
      <g class="env-flake">
        <foreignObject x="-60" y="-60" width="120" height="120">
          <div class="fo"><Flake kind="stellarPlate" :seed="9" :size="120" /></div>
        </foreignObject>
      </g>
    </svg>
    <div class="read" :class="{ on: $clicks >= 1 }">
      <span class="kw">形</span><span class="arrow" /><span class="kw">空</span>
    </div>
  </div>
</div>

<style>
.quote-wrap { display: flex; align-items: flex-end; gap: 22px; }
.tategaki { writing-mode: vertical-rl; font-size: 2.4rem; letter-spacing: .3em; line-height: 2; font-weight: 500; }
.tategaki .ch { opacity: 0; animation: ink 1.4s forwards; display: inline-block; }
@keyframes ink { from { opacity: 0; filter: blur(6px); } to { opacity: 1; filter: blur(0); } }
.quote-wrap .sign { writing-mode: vertical-rl; font-size: 1rem; letter-spacing: .4em; color: #e6cf9a; opacity: 0; animation: ink 1.4s 3.4s forwards; border-right: 1px solid rgba(230,207,154,.5); padding-right: 6px; }
.letter-side { display: flex; flex-direction: column; align-items: center; gap: 26px; }
.envelope { width: 260px; height: 320px; overflow: visible; filter: drop-shadow(0 0 6px rgba(190,220,250,.3)); }
.env { fill: none; stroke: #f1f7fd; stroke-width: 1; stroke-linejoin: round; }
.env.thin { stroke: rgba(207,227,245,.5); }
.env.flap { transform-origin: 0 -10px; animation: open 1.4s 1s cubic-bezier(.5,0,.2,1) forwards; }
@keyframes open { to { transform: scaleY(-1); } }
.fo { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
.env-flake { opacity: 0; transform: translateY(40px); animation: float 2.4s 1.9s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes float { to { opacity: 1; transform: translateY(-95px) rotate(30deg); } }
.read { display: flex; align-items: center; gap: 18px; font-size: 1.6rem; opacity: 0; transition: opacity 1s, filter 1s; filter: blur(4px); }
.read.on { opacity: 1; filter: blur(0); }
.read .arrow { width: 60px; height: 1px; background: #e6cf9a; position: relative; }
.read .arrow::after { content: ''; position: absolute; right: 0; top: -3px; width: 7px; height: 7px; border-top: 1px solid #e6cf9a; border-right: 1px solid #e6cf9a; transform: rotate(45deg); }
</style>

<!--
【34】中谷博士は、「雪は天から送られた手紙である」という言葉を残しています。
（なかや はかせは、「ゆきは てんから おくられた てがみで ある」と いう ことばを のこして います。）

【35】[click] 結晶の形を見ると、空の上がどんな天気か、わかるからです。
（けっしょうの かたちを みると、そらの うえが どんな てんきか、わかる からです。）

【36】私は、この言葉がとても好きです。
（わたしは、この ことばが とても すきです。）
-->

---
transition: wind
clicks: 1
---

<div class="absolute inset-0">
  <GentleSnow :count="80" />
  <div class="end">
    <div class="someday mincho">いつか</div>
    <div class="rule" />
    <div class="thanks mincho" :class="{ on: $clicks >= 1 }">ありがとうございました</div>
  </div>
</div>

<style>
.end { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 28px; }
.someday { font-size: 3.6rem; letter-spacing: .5em; padding-left: .5em; opacity: 0; animation: appear2 2.4s 1s forwards; }
.end .rule { width: 0; height: 1px; background: #e6cf9a; animation: grow2 2s 2s cubic-bezier(.2,.8,.2,1) forwards; }
.end .thanks { font-size: 1.4rem; letter-spacing: .35em; color: #cfe3f5; opacity: 0; filter: blur(4px); transition: all 1.4s; }
.end .thanks.on { opacity: 1; filter: blur(0); }
@keyframes appear2 { from { opacity: 0; filter: blur(10px); } to { opacity: 1; filter: blur(0); } }
@keyframes grow2 { to { width: 200px; } }
</style>

<!--
【37】寒いのは苦手ですが、いつか本物の雪を見に行って、空からの手紙を自分の目で読んでみたいです。
（さむいのは にがてですが、いつか ほんものの ゆきを みに いって、そらからの てがみを じぶんの めで よんで みたいです。）

【38】みなさんも、いつか雪を見るときは、ぜひ手紙を読むように、雪の結晶をよく見てみてください。
（みなさんも、いつか ゆきを みる ときは、ぜひ てがみを よむ ように、ゆきの けっしょうを よく みて みて ください。）

【39】[click] ご清聴ありがとうございました。
（ごせいちょう ありがとう ございました。）
-->
