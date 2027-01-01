---
layout: single
title: null
show_title: false
permalink: /Researches/
author_profile: false
header: false
page_class: page--rx
---

<style>
  #main { width: 100%; max-width: none; margin: 0; padding: 0; }
  #main > .sidebar { display: none; }
  #main > article.page--rx { float: none; width: 100%; max-width: none; margin: 0; padding: 0; }
  #main > article.page--rx .page__inner-wrap { width: 100%; max-width: none; margin: 0; padding: 0; }
  body { background: #041a37; }
  .masthead, .masthead__inner-wrap, .greedy-nav, #site-nav { background: #fff !important; backdrop-filter: none !important; }
  .page__footer { background: #041a37 !important; border-top: 1px solid rgba(255,255,255,.06); }
  .page__footer, .page__footer a { color: #6f8db0 !important; }

  .rx { --a:#2ea9e8; --b:#f0b04a; --d:#7ee0c3; --p:#b39dff; --s:#ffd166; --core:#2ea9e8; --ink:#eaf4ff; --mut:#8fb0d3;
    position: relative; min-height: calc(100vh - 56px); overflow: hidden; color: var(--ink); font-size: 13px; line-height: 1.5;
    font-family: -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: radial-gradient(90% 70% at 50% 45%, #0c4a92 0%, #062a57 50%, #031631 100%); }
  .page__content .rx h1, .page__content .rx h2, .page__content .rx h3, .page__content .rx h4 { margin: 0; padding: 0; border: 0; color: #fff; font-family: inherit; }
  .page__content .rx p { margin: 0; }
  .page__content .rx a { text-decoration: none; }
  .rx-bg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .rx-grid { position: absolute; inset: 0; pointer-events: none; opacity: .55;
    background-image: linear-gradient(rgba(120,180,240,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(120,180,240,.05) 1px, transparent 1px);
    background-size: 46px 46px; mask-image: radial-gradient(70% 70% at 50% 50%, #000 30%, transparent 100%); -webkit-mask-image: radial-gradient(70% 70% at 50% 50%, #000 30%, transparent 100%); }

  .rx-head { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: flex-end; gap: 1rem; max-width: 1240px; margin: 0 auto; padding: 1.6rem 2rem 0; }
  .rx-kick { font-size: 10.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: var(--a); }
  .page__content .rx-head h1 { margin-top: .3rem; font-size: clamp(1.25rem, 2vw, 1.6rem); font-weight: 700; letter-spacing: -.01em; }
  .rx-hint { font-size: 11px; color: var(--mut); display: flex; align-items: center; gap: .5rem; white-space: nowrap; }
  .rx-hint i { width: 7px; height: 7px; border-radius: 50%; background: var(--a); box-shadow: 0 0 0 0 rgba(46,169,232,.6); animation: rxPing 2s infinite; }
  @keyframes rxPing { 70% { box-shadow: 0 0 0 9px rgba(46,169,232,0); } 100% { box-shadow: 0 0 0 0 rgba(46,169,232,0); } }

  /* stage */
  .rx-stage { position: relative; z-index: 2; max-width: 1240px; height: min(760px, calc(100vh - 70px)); min-height: 580px; margin-top: 10px; margin: 0 auto; }
  .rx-lines { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
  .rx-lines path { fill: none; stroke-width: 1.4; stroke-dasharray: 3 7; animation: rxDash 1.6s linear infinite; opacity: .55; transition: opacity .45s, stroke-width .45s; }
  .rx-lines circle { transition: opacity .45s; }
  @keyframes rxDash { to { stroke-dashoffset: -20; } }
  .rx-stage[data-focus] .rx-lines path, .rx-stage[data-focus] .rx-lines circle { opacity: .08; }
  .rx-stage[data-focus] .rx-lines .on { opacity: 1; stroke-width: 2; }

  .hub > .node { position: absolute; z-index: 3; width: 236px; padding: .85rem 1rem; text-align: left; cursor: pointer; color: var(--ink);
    border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); border-radius: 16px;
    background: linear-gradient(160deg, rgba(255,255,255,.09), rgba(255,255,255,.02)); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    box-shadow: 0 10px 30px rgba(0,0,0,.25), inset 0 0 0 1px rgba(255,255,255,.03);
    transition: opacity .45s, filter .45s, transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s, border-color .45s; font: inherit; }
  .hub > .node::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .45s;
    box-shadow: 0 0 0 1px var(--c), 0 0 28px color-mix(in srgb, var(--c) 45%, transparent); }
  .hub.on > .node::after, .hub > .node:hover::after { opacity: 1; }
  .node small { display: block; font-size: 9.5px; font-weight: 800; letter-spacing: .18em; color: var(--c); text-transform: uppercase; }
  .node b { display: block; margin-top: .15rem; font-size: 15px; color: #fff; }
  .node span { display: block; margin-top: .2rem; font-size: 11.5px; color: var(--mut); }
  .node em { display: flex; flex-wrap: wrap; gap: .25rem; margin-top: .5rem; font-style: normal; }
  .node em u { text-decoration: none; padding: .05rem .45rem; border-radius: 999px; font-size: 10.5px; color: #dbe9f7; background: color-mix(in srgb, var(--c) 18%, transparent); }

  .hub-a { --c: var(--a); } .hub-b { --c: var(--b); } .hub-d { --c: var(--d); } .hub-p { --c: var(--p); } .hub-s { --c: var(--s); } .hub-core { --c: var(--core); }
  .hub-a > .node, .hub-b > .node, .hub-d > .node, .hub-p > .node, .hub-s > .node { left: 50%; top: 50%; transform: translate(-50%,-50%); will-change: left, top, transform; }
  .rx-tree { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
  .rx-orbit { position: absolute; left: 50%; top: 50%; border-radius: 50%; border: 1px dashed rgba(120,190,245,.12); transform: translate(-50%,-50%); pointer-events: none; }
  .rx-star { position: absolute; border-radius: 50%; background: #cfe9ff; pointer-events: none; animation: rxTw var(--t,4s) ease-in-out infinite; }
  @keyframes rxTw { 50% { opacity: .15; } }

  /* core */
  .hub-core > .node { left: 50%; top: 50%; width: 270px; transform: translate(-50%,-50%); text-align: center; padding: 1.2rem 1rem 1rem; border-radius: 22px;
    background: radial-gradient(120% 120% at 50% 0%, rgba(46,169,232,.22), rgba(255,255,255,.03)); }
  .hub-core > .node::before { content: ""; position: absolute; left: 50%; top: 50%; width: 360px; height: 360px; margin: -180px 0 0 -180px; border-radius: 50%; pointer-events: none;
    border: 1px dashed rgba(46,169,232,.22); animation: rxSpin 60s linear infinite; }
  @keyframes rxSpin { to { transform: rotate(360deg); } }
  .hub-core > .node::after { content: ""; position: absolute; left: 50%; top: 50%; width: 250px; height: 250px; margin: -125px 0 0 -125px; border-radius: 50%; pointer-events: none; opacity: 1 !important;
    border: 1px solid transparent; border-top-color: rgba(46,169,232,.55); border-right-color: rgba(46,169,232,.15); animation: rxSpin 9s linear infinite reverse; box-shadow: none !important; }
  .hub-core > .node .halo { position: absolute; left: 50%; top: 50%; width: 120px; height: 120px; margin: -60px 0 0 -60px; border-radius: 50%; pointer-events: none; z-index: -1;
    background: radial-gradient(circle, rgba(46,169,232,.35), transparent 70%); animation: rxHalo 3.6s ease-in-out infinite; }
  @keyframes rxHalo { 50% { transform: scale(2.1); opacity: .35; } }
  .rx-logo { display: flex; align-items: center; justify-content: center; gap: .55rem; }
  .rx-logo svg { width: 30px; height: 42px; --nm-pin:#fff; --nm-route:#2ea9e8; --nm-dash:#9fdcfb; filter: drop-shadow(0 0 10px rgba(46,169,232,.5)); }
  .rx-logo b { margin: 0; font-size: 24px; letter-spacing: -.01em; } .rx-logo b i { font-style: normal; color: var(--a); }
  .hub-core .node span { margin-top: .35rem; }
  .hub-core .node em { justify-content: center; }

  /* idle floating */
  .hub > .node { animation: rxFloat 6s ease-in-out infinite; }
  .hub-b > .node { animation-delay: -1.5s; } .hub-d > .node { animation-delay: -3s; } .hub-p > .node { animation-delay: -4.5s; } .hub-core > .node { animation: none; }
  @keyframes rxFloat { 50% { translate: 0 -7px; } }
  .rx-stage[data-focus] .hub > .node { animation-play-state: paused; }
  .rx-auto { position: absolute; z-index: 5; left: 50%; bottom: 1.2%; transform: translateX(-50%); display: flex; gap: .4rem; opacity: 0; transition: opacity .4s; pointer-events: none; }
  .rx-stage.autoplay .rx-auto { opacity: 1; }
  .rx-auto i { width: 18px; height: 3px; border-radius: 2px; background: rgba(255,255,255,.18); overflow: hidden; position: relative; }
  .rx-auto i.on::after { content: ""; position: absolute; inset: 0; background: var(--a); transform-origin: left; animation: rxBar var(--dur, 4.8s) linear forwards; }
  @keyframes rxBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }

  /* focus state */
  .rx-stage[data-focus] .hub:not(.on) > .node { opacity: .1; filter: blur(2px); pointer-events: none; }
  .rx-stage[data-focus="core"] .hub-core > .node { transform: translate(-50%,-50%) scale(.9); }

  /* panels */
  .panel { position: absolute; z-index: 4; top: 5%; bottom: 5%; display: flex; flex-direction: column; gap: .7rem; padding: 1.1rem 1.2rem; overflow: auto;
    border: 1px solid color-mix(in srgb, var(--c) 35%, transparent); border-radius: 20px;
    background: linear-gradient(160deg, rgba(10,50,100,.82), rgba(4,22,48,.88)); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 30px 80px rgba(0,0,0,.45), 0 0 50px color-mix(in srgb, var(--c) 14%, transparent);
    opacity: 0; visibility: hidden; transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1), visibility 0s .5s; }
  .scale-view { position: relative; flex: 1; min-height: 260px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,209,102,.25); background: radial-gradient(100% 100% at 50% 0%, rgba(46,169,232,.12), rgba(3,18,40,.5)); }
  .scale-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hub-a .panel, .hub-b .panel, .hub-d .panel, .hub-p .panel, .hub-s .panel { left: 3%; right: 3%; transform: scale(.97); }
  .hub-core .panel.core-panel { left: 14%; right: 14%; top: 1%; bottom: 2%; padding: 0; gap: .5rem; overflow: visible; background: none; border: 0; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; transform: none; }
  .core-panel > .holo { position: absolute; left: 0; right: 0; top: 0; bottom: calc(50% + 92px); }
  .core-panel > .algo-row { position: absolute; left: 0; right: 0; top: calc(50% + 96px); }
  .core-panel > .p-btns { position: absolute; left: 0; right: 0; bottom: 0; }
  /* hologram projected above the core */
  .holo { display: flex; justify-content: center; min-height: 170px; }
  .holo-screen { position: relative; width: min(640px, 100%); height: 100%; clip-path: inset(100% 0 0 0 round 14px); opacity: 0;
    transition: clip-path .8s cubic-bezier(.2,.9,.2,1) .1s, opacity .3s .1s; border-radius: 14px;
    background: radial-gradient(80% 90% at 50% 60%, rgba(46,169,232,.16), rgba(46,169,232,.03) 70%, transparent);
    box-shadow: inset 0 0 0 1px rgba(110,200,255,.28), 0 0 40px rgba(46,169,232,.22); }
  .hub.on .holo-screen { clip-path: inset(0 0 0 0 round 14px); opacity: 1; animation: rxFlick 5s infinite 1s; }
  @keyframes rxFlick { 0%, 92%, 100% { opacity: 1; } 93% { opacity: .75; } 95% { opacity: .95; } 96% { opacity: .8; } }
  .holo-screen::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background: repeating-linear-gradient(180deg, rgba(46,169,232,.07) 0 1px, transparent 1px 4px); animation: rxScan 6s linear infinite; }
  @keyframes rxScan { to { background-position: 0 80px; } }
  .holo-tile { position: absolute; inset: 8px; border-radius: 10px; overflow: hidden; background: transparent; box-shadow: none; }
  .holo-tile canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .algo-cap span.av { display: none; } .algo-cap span.av.on { display: inline; } .algo-cap span.av::before { content: " · "; }
  .holo-screen::after { z-index: 3; }
  .holo-beam { position: absolute; left: 50%; bottom: -80px; width: min(640px, 100%); height: calc(100% + 80px); transform: translateX(-50%); pointer-events: none;
    clip-path: polygon(46% 100%, 54% 100%, 100% 0, 0 0); opacity: 0; transition: opacity .6s;
    background: linear-gradient(0deg, rgba(46,169,232,.38), rgba(46,169,232,.05) 70%, transparent); filter: blur(2px); }
  .hub.on .holo-beam { opacity: .7; }
  .algo-row { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .6rem; }
  .algo-row .mt { padding: .6rem .8rem; background: rgba(6,30,62,.85); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .algo-row .mt span { font-size: 11.5px; } .algo-row .mt i { display: none; }
  .algo-row .mt.on { border-color: var(--a); background: rgba(16,70,130,.9); box-shadow: 0 0 22px rgba(46,169,232,.35); }
  .algo-cap { position: absolute; left: 50%; top: -14px; transform: translateX(-50%); white-space: nowrap; padding: .15rem .6rem; border-radius: 999px; font-size: 11px; font-weight: 700; color: #dff1ff; background: rgba(4,26,55,.6); border: 1px solid rgba(46,169,232,.35); z-index: 2; }
  .algo { display: grid; grid-template-columns: 250px minmax(0,1fr); gap: .8rem; flex: 1; min-height: 0; }
  .algo-list { display: flex; flex-direction: column; gap: .5rem; }
  .algo-list .mt { padding: .55rem .75rem; } .algo-list .mt span { font-size: 11.5px; } .algo-list .mt i { display: none; }
  .algo-list .mt.on { border-color: var(--a); background: rgba(46,169,232,.14); box-shadow: 0 0 20px rgba(46,169,232,.2); }
  .algo-view { position: relative; min-height: 200px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(46,169,232,.25);
    background: radial-gradient(100% 100% at 50% 0%, rgba(46,169,232,.12), rgba(3,18,40,.6)); }
  .algo-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .algo-cap { position: absolute; left: 12px; top: 10px; padding: .15rem .55rem; border-radius: 999px; font-size: 11px; font-weight: 700; color: #dff1ff; background: rgba(4,26,55,.7); border: 1px solid rgba(46,169,232,.35); }
  .hub.on .panel { opacity: 1; visibility: visible; transform: none; transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1), visibility 0s; }
  .panel > * { opacity: 0; transform: translateY(12px); transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1); }
  .hub.on .panel > * { opacity: 1; transform: none; transition-delay: calc(.08s + var(--i, 0) * .07s); }
  .panel { scrollbar-width: none; -ms-overflow-style: none; } .panel::-webkit-scrollbar { display: none; }
  .hub-p .pj { padding: .55rem .7rem; } .page__content .hub-p .pj p { font-size: 11px; }
  .p-head { display: flex; align-items: baseline; gap: .6rem; padding-bottom: .55rem; border-bottom: 1px solid rgba(255,255,255,.08); }
  .p-head small { font-size: 9.5px; font-weight: 800; letter-spacing: .18em; color: var(--c); }
  .page__content .p-head h2 { font-size: 17px; }
  .p-head span { margin-left: auto; font-size: 11px; color: var(--mut); }
  .p-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: .7rem; }

  /* study card */
  .sc { position: relative; display: flex; flex-direction: column; border-radius: 14px; overflow: hidden; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.09);
    transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s, background .35s, box-shadow .35s; }
  .sc:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--c) 70%, transparent); background: rgba(255,255,255,.08); box-shadow: 0 14px 30px rgba(0,0,0,.35); }
  .sc-img { position: relative; height: 112px; margin: 6px 6px 0; border-radius: 10px; overflow: hidden; background: #eef4fb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 0 24px color-mix(in srgb, var(--c) 25%, transparent); }
  .sc-img img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; transition: transform .6s, opacity .4s; }
  /* white-background figures become dark-mode: invert lightness, keep hues, glow with screen blending */
  .sc-img img.inv { filter: invert(1) hue-rotate(180deg) saturate(1.4) brightness(1.05); mix-blend-mode: screen; opacity: .92; }
  .sc:hover .sc-img img { transform: scale(1.06); }
  .sc-img::after { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(180deg, transparent 45%, rgba(6,32,66,.75)); transition: opacity .45s; }
  .p-grid.sx .sc:hover .sc-img::after { opacity: 0; }
  .sc-body { padding: .7rem .8rem .8rem; display: flex; flex-direction: column; gap: .25rem; flex: 1; }
  .page__content .sc h3 { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; font-size: 14px; }
  .tg { padding: .04rem .42rem; border-radius: 5px; font-size: 9px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; background: rgba(46,169,232,.16); color: #8fd2f7; }
  .tg.pub { background: rgba(80,210,140,.16); color: #8ff0b8; } .tg.rev { background: rgba(240,140,60,.18); color: #ffc08a; }
  .page__content .sc p { font-size: 12px; color: #b5cbe3; }
  .sc .more { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s cubic-bezier(.2,.8,.2,1); }
  .sc:hover .more, .sc:focus-within .more { grid-template-rows: 1fr; }
  .sc .more > div { overflow: hidden; }
  .page__content .sc p.key { margin-top: .3rem; padding: .4rem .5rem; border-radius: 8px; font-size: 11.5px; color: #e6f2ff; background: color-mix(in srgb, var(--c) 14%, transparent); }
  .sc p.key b { color: var(--c); }
  .sc-foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-top: auto; padding-top: .45rem; }
  .sc-foot .v { font-size: 11px; color: var(--mut); }
  .sc-foot .l { display: flex; gap: .6rem; }
  .page__content .sc-foot .l a { font-size: 11.5px; font-weight: 700; color: var(--c); }
  .page__content .sc-foot .l a:hover { color: #fff; }

  /* module tiles (core) */
  .mt { display: flex; flex-direction: column; gap: .25rem; padding: .8rem .9rem; border-radius: 14px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); color: var(--ink);
    transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s, background .35s; }
  .page__content a.mt { color: var(--ink); }
  .mt:hover { transform: translateY(-4px); border-color: var(--a); background: rgba(46,169,232,.12); }
  .mt small { font-size: 9.5px; font-weight: 800; letter-spacing: .18em; color: var(--a); }
  .mt b { font-size: 15px; color: #fff; } .mt span { font-size: 12px; color: #b5cbe3; } .mt i { font-style: normal; margin-top: auto; padding-top: .3rem; font-size: 11.5px; font-weight: 700; color: var(--a); }
  .p-btns { display: flex; gap: .5rem; flex-wrap: wrap; }
  .page__content .p-btns a { padding: .38rem .85rem; border-radius: 999px; font-size: 12px; font-weight: 700; color: #fff; border: 1px solid rgba(255,255,255,.22); }
  .page__content .p-btns a.pri { background: var(--a); border-color: var(--a); color: #04234a; }

  /* data */
  .dt { display: grid; grid-template-columns: 1.1fr 1fr; gap: 1rem; align-items: center; }
  .dt img { width: 100%; border-radius: 12px; background: #eef4fb; box-shadow: 0 0 30px rgba(126,224,195,.25); }
  .stats { display: grid; grid-template-columns: repeat(2,1fr); gap: .5rem; margin: .6rem 0; }
  .stats div { padding: .5rem .6rem; border-radius: 10px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08); }
  .stats b { display: block; font-size: 16px; color: var(--d); } .stats span { font-size: 11px; color: var(--mut); }

  /* projects */
  .pj { display: flex; flex-direction: column; gap: .3rem; padding: .7rem .8rem; border-radius: 14px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.09);
    transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s, background .35s; }
  .pj:hover { transform: translateY(-3px); border-color: var(--p); background: rgba(179,157,255,.09); }
  .pj-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; height: 28px; }
  .pj-top img { height: 24px; max-width: 60%; object-fit: contain; padding: 2px 6px; border-radius: 6px; background: #fff; box-sizing: content-box; }
  .pj-top .nm { font-size: 11.5px; font-weight: 800; color: #fff; }
  .per { font-size: 10px; color: var(--mut); white-space: nowrap; }
  .per.on { color: #8ff0b8; } .per.on::before { content: "● "; }
  .page__content .pj h3 { font-size: 12.5px; line-height: 1.3; }
  .page__content .pj p { font-size: 11.5px; color: #a9c0da; }

  /* paper cards: hovered card widens and reveals details */
  .p-grid.sx { display: flex; gap: .7rem; align-items: stretch; }
  .p-grid.sx .sc { flex: 1 1 0; min-width: 0; transition: flex .55s cubic-bezier(.2,.8,.2,1), transform .35s, border-color .35s, background .35s, box-shadow .35s; }
  .p-grid.sx:hover .sc { flex: .75 1 0; }
  .p-grid.sx .sc:hover { flex: 2.3 1 0; transform: translateY(-3px); }
  .p-grid.sx .sc-img { transition: height .55s cubic-bezier(.2,.8,.2,1); }
  .p-grid.sx .sc:hover .sc-img { height: 190px; }
  .p-grid.sx .sc:hover .sc-img img { object-fit: contain; transform: none; opacity: 1; }
  .page__content .sc ul.det { margin: .45rem 0 0; padding: 0; list-style: none; }
  .page__content .sc ul.det li { position: relative; margin: 0 0 .2rem; padding-left: .9rem; font-size: 11.5px; line-height: 1.45; color: #cfe0f2; }
  .sc ul.det li::before { content: ""; position: absolute; left: 0; top: .5em; width: 5px; height: 5px; border-radius: 50%; background: var(--c); box-shadow: 0 0 6px var(--c); }
  .page__content .sc ul.det li:last-child { color: var(--mut); }


  /* ---------- airy panel content: no boxed cards, just content with room to breathe ---------- */
  .hub-a .panel, .hub-b .panel, .hub-d .panel, .hub-p .panel, .hub-s .panel { padding: 1.7rem 2.4rem 1.9rem; gap: 1.3rem; border: 0; border-radius: 32px;
    background: radial-gradient(130% 110% at 50% 35%, rgba(5,30,64,.93) 0%, rgba(4,24,52,.86) 60%, rgba(3,18,40,.55) 100%);
    box-shadow: 0 0 90px 30px rgba(3,18,40,.55); }
  .p-head { border-bottom: 0; padding-bottom: 0; gap: .8rem; }
  .page__content .p-head h2 { font-size: 19px; font-weight: 600; }
  .p-head::after { content: ""; flex: 0 0 60px; height: 1px; align-self: center; background: linear-gradient(90deg, var(--c), transparent); order: 1; }
  .p-head span { order: 2; }
  /* papers */
  .p-grid.sx { gap: 2rem; }
  .sc, .sc:hover { background: none; border: 0; border-radius: 0; box-shadow: none; overflow: visible; }
  .sc-img { margin: 0; height: 130px; border-radius: 12px; box-shadow: 0 0 30px color-mix(in srgb, var(--c) 18%, transparent); }
  .sc-body { padding: .85rem 0 0; gap: .4rem; }
  .page__content .sc h3 { font-size: 15px; }
  .page__content .sc p { font-size: 12.5px; line-height: 1.6; }
  .page__content .sc p.key { background: none; padding: 0 0 0 .7rem; border-left: 2px solid var(--c); border-radius: 0; }
  .sc-foot { padding-top: .7rem; }
  /* data */
  .dt { gap: 2.4rem; }
  .page__content .dt p { line-height: 1.7; }
  .stats { gap: 1.1rem 1.6rem; margin: 1.2rem 0; }
  .stats div { padding: 0 0 0 .8rem; background: none; border: 0; border-left: 2px solid rgba(126,224,195,.45); border-radius: 0; }
  .stats b { font-size: 19px; }
  /* projects */
  .hub-p .p-grid { grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)) !important; gap: 1.7rem 2.6rem; }
  .pj, .hub-p .pj { padding: 0 0 0 1rem; gap: .45rem; background: none; border: 0; border-left: 2px solid rgba(179,157,255,.3); border-radius: 0; }
  .pj:hover { background: none; border-left-color: var(--p); transform: translateX(3px); }
  .pj-top { height: auto; justify-content: flex-start; gap: .8rem; }
  .pj-top img { height: 20px; }
  .page__content .pj h3 { font-size: 13.5px; line-height: 1.4; }
  .page__content .pj p, .page__content .hub-p .pj p { font-size: 12px; line-height: 1.6; color: #a9c0da; }
  .scale-view { border: 0; border-radius: 22px; background: radial-gradient(100% 100% at 50% 30%, rgba(46,169,232,.1), transparent 75%); }
  /* content-shaped panels */
  .dt { grid-template-columns: 1fr !important; gap: 1.1rem !important; align-items: start; }
  .dt img { width: 100%; height: auto; max-height: 240px; object-fit: contain; }
  .dt .stats { grid-template-columns: repeat(4, minmax(0,1fr)); }
  @media (max-width: 700px) { .dt .stats { grid-template-columns: repeat(2, 1fr); } }
  .hub-p .p-grid { grid-template-columns: 1fr !important; gap: 1.15rem !important; }
  .pj-top { flex-wrap: wrap; }
  .pj-top img { height: 26px; width: auto; max-width: 160px; object-fit: contain; padding: 3px 8px; }
  .hub-s .panel .scale-view { min-height: 320px; }
  @media (max-width: 900px) { .hub-a .panel, .hub-b .panel, .hub-d .panel, .hub-p .panel, .hub-s .panel { padding: 1.2rem 1.2rem 1.4rem; } }

  /* auto-hiding navigation: hidden during the intro, revealed by moving the pointer to the top afterwards */
  .masthead { position: fixed !important; top: 0; left: 0; right: 0; z-index: 60; animation: none !important; transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .3s; }
  body.nav-hide .masthead { transform: translateY(-105%); }
  body:not(.nav-hide) .masthead { box-shadow: 0 6px 24px rgba(0,0,0,.25); }
  .nav-peek { position: fixed; top: 0; left: 0; right: 0; height: 10px; z-index: 59; }
  /* ---------- scroll intro ---------- */
  .ix { position: fixed; inset: 0; z-index: 70; background: #020b18; transition: opacity 1.1s ease; }
  .ix.done { opacity: 0; pointer-events: none; }
  body.ix-lock { overflow: hidden; }
  .ix-sticky { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(80% 70% at 50% 50%, #06204a 0%, #030f24 60%, #01070f 100%); }
  .ix canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .ix-text { position: absolute; left: clamp(1.2rem, 6vw, 5rem); bottom: 14vh; max-width: 460px; color: #eaf4ff; transition: opacity .5s, transform .5s; font-family: -apple-system, "Segoe UI", Roboto, sans-serif; }
  .ix-text.swap { opacity: 0; transform: translateY(10px); }
  .ix-kick { font-size: 11px; font-weight: 800; letter-spacing: .22em; text-transform: uppercase; color: #2ea9e8; }
  .page__content .ix-text h2 { margin: .35rem 0 .4rem; padding: 0; border: 0; color: #fff; font-size: clamp(1.4rem, 2.6vw, 2.2rem); line-height: 1.15; font-family: inherit; }
  .page__content .ix-text p { margin: 0; font-size: 14px; color: #9fc3e2; }
  .ix-dots { position: absolute; right: 2rem; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: .6rem; }
  .ix-dots i { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.2); transition: background .3s, transform .3s; }
  .ix-dots i.on { background: #2ea9e8; transform: scale(1.4); box-shadow: 0 0 10px #2ea9e8; }
  .page__content a.ix-skip { position: absolute; right: 2rem; bottom: 1.6rem; font-size: 12px; font-weight: 700; color: #9fc3e2; text-decoration: none; padding: .35rem .8rem; border: 1px solid rgba(255,255,255,.18); border-radius: 999px; }
  .ix-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(255,255,255,.06); }
  .ix-bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg,#2ea9e8,#ffd166); }
  .ix-hint { position: absolute; left: 50%; bottom: 1.6rem; transform: translateX(-50%); font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: #6f8db0; animation: ixBob 2s ease-in-out infinite; }
  .ix-hint::after { content: ""; display: block; width: 1px; height: 22px; margin: .4rem auto 0; background: linear-gradient(#6f8db0, transparent); }
  @keyframes ixBob { 50% { transform: translate(-50%, 5px); } }
  @media (prefers-reduced-motion: reduce) { .ix { display: none; } }

  /* mobile: stacked, tap to expand */
  @media (max-width: 900px) {
    .rx-head { flex-direction: column; align-items: flex-start; padding: 1.2rem 1rem 0; }
    .rx-stage { height: auto; min-height: 0; padding: 1rem; display: flex; flex-direction: column; gap: .8rem; }
    .rx-lines, .rx-tree, .hub-core > .node::before { display: none; }
    .hub > .node, .hub-core > .node { position: relative; inset: auto; left: auto; right: auto; top: auto; bottom: auto; width: 100%; transform: none !important; box-sizing: border-box; }
    .rx-stage[data-focus] .hub:not(.on) > .node { opacity: 1; filter: none; pointer-events: auto; }
    .panel, .hub-a .panel, .hub-b .panel, .hub-d .panel, .hub-p .panel, .hub-core .panel { position: relative !important; inset: auto !important; left: auto; right: auto; top: auto; bottom: auto; display: none; margin-top: .5rem; transform: none; }
    .hub.on .panel { display: flex; }
    .hub-p .p-grid { grid-template-columns: 1fr !important; }
    .dt { grid-template-columns: 1fr; } .holo-beam { display: none; } .core-panel > .holo, .core-panel > .algo-row, .core-panel > .p-btns { position: relative; inset: auto; } .holo { height: 220px; } .algo-row { grid-template-columns: 1fr; }
    .hub-core .panel.core-panel { background: none; }
    .p-grid.sx { flex-direction: column; } .p-grid.sx .sc, .p-grid.sx:hover .sc, .p-grid.sx .sc:hover { flex: none; }
  }
  @media (prefers-reduced-motion: reduce) { .rx *, .rx *::before { animation: none !important; transition: none !important; } }
</style>

<script>if (/[?&]embed\b/.test(location.search)) document.documentElement.classList.add('rx-embed');</script>
<style>
  html.rx-embed, html.rx-embed body { background: #04234a !important; overflow: hidden !important; }
  html.rx-embed .masthead, html.rx-embed .rvs, html.rx-embed .nav-peek, html.rx-embed .page__footer, html.rx-embed #rx-stage,
  html.rx-embed .ix-text, html.rx-embed .ix-dots, html.rx-embed .ix-skip, html.rx-embed .ix-bar, html.rx-embed .ix-hint { display: none !important; }
  html.rx-embed .ix-sticky { background: transparent; }
  html.rx-embed #ix-cv { transition: opacity .7s; }
</style>
<section class="ix" id="ix" aria-label="Intro: the universe of human mobility">
  <div class="ix-sticky">
    <canvas id="ix-cv" aria-hidden="true"></canvas>
    <div class="ix-text" id="ix-text"><div class="ix-kick" id="ix-kick">01 · Observations</div><h2 id="ix-title">The Universe of Human Mobility</h2><p id="ix-sub">Millions of location observations, floating without structure.</p></div>
    <div class="ix-dots" id="ix-dots"><i class="on"></i><i></i><i></i><i></i><i></i><i></i></div>
    <a class="ix-skip" href="#rx" id="ix-skip">Skip intro →</a>
    <div class="ix-bar"><i id="ix-bar"></i></div>
  </div>
</section>

{% include research-view-switch.html view="universe" %}
<div class="rx" id="rx">
  <canvas class="rx-bg" id="rx-bg" aria-hidden="true"></canvas>
  <div class="rx-grid" aria-hidden="true"></div>


  <div class="rx-stage" id="rx-stage">
    <svg class="rx-lines" id="rx-lines" aria-hidden="true"></svg>

    <!-- CORE -->
    <div class="hub hub-core" data-k="core">
      <button class="node" type="button" aria-expanded="false">
        <i class="halo" aria-hidden="true"></i><div class="rx-logo">{% include novamatch-logo.html %}<b>Nova<i>Match</i></b></div>
        <span>My research system · raw location data → roads people travel → planning models</span>
        <em><u>Recover</u><u>Represent</u><u>Translate</u></em>
      </button>
      <div class="panel core-panel">
        <div class="holo" style="--i:0"><div class="holo-beam" aria-hidden="true"></div><div class="holo-screen"><div class="holo-tile"><canvas id="rx-holo"></canvas></div><span class="algo-cap"><b id="rx-algo-name">Recover</b> · <span id="rx-cap">raw points → a trajectory on the road network</span></span></div></div>
        <div class="algo-row" style="--i:1">
          <a class="mt on" data-algo="recover" href="/novamatch/map-matching/"><small>01 · RECOVER</small><b>Map matching</b><span>Sparse, noisy points → the road path each trip took (Sup-HMM).</span><i>Open module →</i></a>
          <a class="mt" data-algo="represent" href="/novamatch/trajectory-representation/"><small>02 · REPRESENT</small><b>PM-Tree</b><span>Rank points by priority; use only what each task needs.</span><i>Open module →</i></a>
          <a class="mt" data-algo="translate" href="/novamatch/network-translation/"><small>03 · TRANSLATE</small><b>Network translation</b><span>Road trajectories → planning links and zones, without invented travel.</span><i>Open module →</i></a>
        </div>
        <div class="p-btns" style="--i:2;justify-content:center"><a class="pri" href="/novamatch/">Explore NovaMatch →</a><a href="/novamatch/map-matching/#demo">Live demo</a></div>
      </div>
    </div>

    <!-- BRANCH A -->
    <div class="hub hub-a" data-k="a">
      <button class="node" type="button" aria-expanded="false">
        <small>Branch A</small><b>Methods &amp; Algorithms</b><span>Recover, represent and translate mobility data</span>
        <em><u>Sup-HMM</u><u>PM-Tree</u><u>Translation</u></em>
      </button>
      <div class="panel">
        <div class="p-head" style="--i:0"><small>BRANCH A</small><h2>Methods &amp; Algorithms</h2><span>3 studies</span></div>
        <div class="p-grid sx">
          <article class="sc" style="--i:1">
            <div class="sc-img"><img src="/images/suphmm/framework.png" alt="Sup-HMM framework"></div>
            <div class="sc-body"><h3>Sup-HMM <span class="tg pub">Published</span></h3><p>Bayesian-optimized HMM map matching for sparse, noisy LBS data.</p>
              <div class="more"><div><p class="key">Powers NovaMatch <b>Recover</b>.</p><ul class="det"><li>Reliable trajectory reconstruction from incomplete observations</li><li>Bayesian optimization tunes the HMM for each data source</li><li>Supplementary transitions handle long gaps and large errors</li><li>Authors: R. Li, X. Wu, W. Luo, A. Tavakoli, C. Nataraj, C. Xiong</li></ul></div></div>
              <div class="sc-foot"><span class="v">IEEE T-ITS · 2026</span><span class="l"><a href="https://doi.org/10.1109/TITS.2026.3740031" target="_blank" rel="noopener noreferrer">Paper ↗</a><a href="/novamatch/map-matching/#demo">Demo</a></span></div></div>
          </article>
          <article class="sc" style="--i:2">
            <div class="sc-img"><img src="/images/pmtree/pmtree_build_animation.gif" alt="PM-Tree construction"></div>
            <div class="sc-body"><h3>PM-Tree <span class="tg">Under review</span></h3><p>Priority-guided hierarchical trajectory representation.</p>
              <div class="more"><div><p class="key">~<b>3%</b> of points recover <b>96%</b> of structure.</p><ul class="det"><li>Points ranked by priority, stacked into nested layers</li><li>Each layer is a normal trajectory any engine can use</li><li>Large datasets run faster with equal or better accuracy</li><li>TRB 2027 poster · Session 3084</li></ul></div></div>
              <div class="sc-foot"><span class="v">IEEE T-ITS · TRB 2027</span><span class="l"><a href="/publications/">Paper</a><a href="/pm-tree/">Story ↗</a></span></div></div>
          </article>
          <article class="sc" style="--i:3">
            <div class="sc-img"><img src="/images/HSMM-T.png" alt="Selective trajectory translation"></div>
            <div class="sc-body"><h3>Selective Translation <span class="tg">Under review</span></h3><p>Observed trajectories onto planning networks, without invented travel.</p>
              <div class="more"><div><p class="key">Powers NovaMatch <b>Translate</b>.</p><ul class="det"><li>Keeps only the planning links the data supports</li><li>Unsupported stretches become travel through zones</li><li>Hybrid record: link → zone → link, ready for calibration</li><li>Applied to the VDOT Richmond regional model</li></ul></div></div>
              <div class="sc-foot"><span class="v">TR Part C</span><span class="l"><a href="/publications/">Paper</a><a href="/novamatch/network-translation/">Module</a></span></div></div>
          </article>
        </div>
      </div>
    </div>

    <!-- BRANCH B -->
    <div class="hub hub-b" data-k="b">
      <button class="node" type="button" aria-expanded="false">
        <small>Branch B</small><b>Empirical &amp; Planning Analysis</b><span>What recovered travel reveals for planning</span>
        <em><u>Zone Connectors</u><u>Transit Mirage</u></em>
      </button>
      <div class="panel">
        <div class="p-head" style="--i:0"><small>BRANCH B</small><h2>Empirical &amp; Planning Analysis</h2><span>2 studies</span></div>
        <div class="p-grid sx">
          <article class="sc" style="--i:1">
            <div class="sc-img"><img src="/images/connector/mismatch.jpg" alt="Connector mismatch map"></div>
            <div class="sc-body"><h3>Zone Connector Usage <span class="tg">Under review</span></h3><p>Do observed trips follow zone connector assumptions? 778,551 connected-vehicle trips in a VDOT model.</p>
              <div class="more"><div><p class="key">Only <b>17.1%</b> of access points match a connector; route similarity <b>0.20 → 0.96</b>.</p><ul class="det"><li>778,551 connected-vehicle trajectories, VDOT Richmond model</li><li>Median access/egress deviation exceeds 600 m</li><li>Connectors, not routing, drive much of the route mismatch</li><li>TRB 2027 poster · Session 3085</li></ul></div></div>
              <div class="sc-foot"><span class="v">Transportmetrica A</span><span class="l"><a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7541649" target="_blank" rel="noopener noreferrer">Preprint ↗</a><a href="/connector-usage/">Story ↗</a></span></div></div>
          </article>
          <article class="sc" style="--i:2">
            <div class="sc-img"><img src="/images/Transit_Desert/TD_Picture8.png" alt="Transit Mirage"></div>
            <div class="sc-body"><h3>Transit Mirage <span class="tg rev">Under revision</span></h3><p>Rethinking transit deserts with observed trips: apparent gaps vs. real ones.</p>
              <div class="more"><div><p class="key">Implications for <b>equity</b> and transit planning.</p><ul class="det"><li>Trip-level mobility data instead of static coverage</li><li>Separates apparent transit deserts from real gaps</li><li>Implications for equity and service planning</li><li>Presented at TRB 2026, Lectern Session 4018</li></ul></div></div>
              <div class="sc-foot"><span class="v">TR Part A</span><span class="l"><a href="/publications/">Paper</a><a href="/transitdesert/">Project ↗</a></span></div></div>
          </article>
        </div>
      </div>
    </div>

    <!-- DATA -->
    <div class="hub hub-d" data-k="d">
      <button class="node" type="button" aria-expanded="false">
        <small>Data</small><b>Complete Trip</b><span>Linked multimodal mobility dataset</span>
        <em><u>28.7M+ trips</u><u>Open preprint</u></em>
      </button>
      <div class="panel">
        <div class="p-head" style="--i:0"><small>DATA</small><h2>Complete Trip dataset</h2><span>Feeds the system</span></div>
        <div class="dt" style="--i:1">
          <img src="/images/CompleteTrip.png" alt="Complete Trip dataset">
          <div>
            <p style="color:#b5cbe3;font-size:12.5px">Complete door-to-door journeys reconstructed from passively collected LBS observations across the Salt Lake City region.</p>
            <div class="stats"><div><b>28.7M+</b><span>complete trips</span></div><div><b>282K+</b><span>unique devices</span></div><div><b>4 modes</b><span>car · walk/bike · bus · rail</span></div><div><b>2020</b><span>full year · 6 counties</span></div></div>
            <div class="p-btns"><a class="pri" style="background:var(--d);border-color:var(--d)" href="https://ruohanlixyf.github.io/Complete-Trip-Data-Explorer/index.html" target="_blank" rel="noopener noreferrer">Explorer ↗</a><a href="https://arxiv.org/abs/2607.15436" target="_blank" rel="noopener noreferrer">arXiv ↗</a><a href="https://github.com/villanova-transportation/Complete-Trip-Data" target="_blank" rel="noopener noreferrer">Data ↗</a></div>
          </div>
        </div>
      </div>
    </div>

    <!-- SCALE -->
    <div class="hub hub-s" data-k="s">
      <button class="node" type="button" aria-expanded="false">
        <small>Infrastructure</small><b>Large-scale Processing</b><span>Thousands of TB of real data · Linux cluster</span>
        <em><u>1,000+ TB</u><u>Parallel jobs</u></em>
      </button>
      <div class="panel">
        <div class="p-head" style="--i:0"><small>INFRASTRUCTURE</small><h2>Large-scale data processing</h2><span>1,000+ TB of real data</span></div>
        <div class="scale-view" style="--i:1"><canvas id="rx-scale"></canvas></div>
      </div>
    </div>

    <!-- PROJECTS -->
    <div class="hub hub-p" data-k="p">
      <button class="node" type="button" aria-expanded="false">
        <small>Applied</small><b>Sponsored Projects</b><span>Where the system meets agencies</span>
        <em><u>VDOT</u><u>PennDOT</u><u>DVRPC</u><u>FHWA</u></em>
      </button>
      <div class="panel">
        <div class="p-head" style="--i:0"><small>APPLIED</small><h2>Sponsored &amp; Collaborative Projects</h2><span>6 projects</span></div>
        <div class="p-grid">
          <article class="pj" style="--i:1"><div class="pj-top"><img src="/images/logos/dvrpc.png" alt="DVRPC"><span class="per on">2026 – now</span></div><h3>Regional Land Use Modeling &amp; Future-Year Scenarios</h3><p>Calibration, validation and scenario development.</p></article>
          <article class="pj" style="--i:2"><div class="pj-top"><span class="nm">Human Centered Cities Lab</span><span class="per on">2026 – now</span></div><h3>From Data to Design: Pedestrian Infrastructure for Well-Being</h3><p>GPS trajectories + built environment + experience data.</p></article>
          <article class="pj" style="--i:3"><div class="pj-top"><img src="/images/logos/penndot.png" alt="PennDOT"><span class="per on">2026 – now</span></div><h3>Enhanced Vehicle Inspection Station Research</h3><p>Statewide coverage, saturation and audit-priority metrics.</p></article>
          <article class="pj" style="--i:4"><div class="pj-top"><img src="/images/logos/vdot.png" alt="VDOT"><span class="per">2025 – 2026</span></div><h3>Big Data to Verify Route Choice in Travel Demand Models</h3><p>Outputs: Selective Translation · Zone Connectors.</p></article>
          <article class="pj" style="--i:5"><div class="pj-top"><img src="/images/logos/fhwa.png" alt="FHWA"><span class="per">2023 – 2025</span></div><h3>Complete Trip Data Analysis &amp; Multimodal Measures</h3><p>Output: the Complete Trip dataset.</p></article>
          <article class="pj" style="--i:6"><div class="pj-top"><span class="nm">Hobby Airport</span><span class="per">2024 – 2025</span></div><h3>Hobby Airport Landside Traffic Analysis</h3><p>VISSIM microsimulation and scenario evaluation.</p></article>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
(function () {
  var stage = document.getElementById('rx-stage'), svg = document.getElementById('rx-lines');
  if (!stage) return;
  var hubs = [].slice.call(stage.querySelectorAll('.hub')), timer = null, cur = null;
  var mobile = function () { return window.matchMedia('(max-width: 900px)').matches; };

  function open(k) {
    clearTimeout(timer); if (cur === k) return; cur = k;
    stage.setAttribute('data-focus', k);
    hubs.forEach(function (h) { var on = h.dataset.k === k; h.classList.toggle('on', on); h.querySelector('.node').setAttribute('aria-expanded', on); });
    [].forEach.call(svg.querySelectorAll('[data-k]'), function (el) { el.classList.toggle('on', el.getAttribute('data-k') === k); });
  }
  function close() {
    cur = null; stage.removeAttribute('data-focus');
    hubs.forEach(function (h) { h.classList.remove('on'); h.querySelector('.node').setAttribute('aria-expanded', 'false'); });
    [].forEach.call(svg.querySelectorAll('.on'), function (el) { el.classList.remove('on'); });
  }
  hubs.forEach(function (h) {
    var k = h.dataset.k, node = h.querySelector('.node'), panel = h.querySelector('.panel');
    [node, panel].forEach(function (el) {
      el.addEventListener('mouseenter', function () { if (!mobile()) open(k); });
      el.addEventListener('mouseleave', function () { if (!mobile()) { clearTimeout(timer); timer = setTimeout(close, 260); } });
    });
    node.addEventListener('click', function () { if (cur === k) close(); else open(k); });
    node.addEventListener('focus', function () { if (!mobile()) open(k); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* ---------- tree mode: NovaMatch is a trunk wrapped in rotating light bands; modules ride the helix ---------- */
  var KEYS = ['a', 'b', 's', 'd', 'p'];
  var LV = { a: [.13, 0], b: [.31, 144], s: [.5, 288], d: [.69, 72], p: [.87, 216] };          /* [height from top, phase on the helix] */
  var SPREAD = { a: [.16, .17], b: [.84, .17], s: [.5, .89], d: [.16, .8], p: [.84, .8] };      /* "show everything" layout */
  var appear = 0, coreEl = stage.querySelector('.hub-core > .node'), ang = 0, lastT = 0, hoverAny = false, mode = 'tree', mix = 0, presenting = null, prevTh = {}, coreShown = false;
  for (var si = 0; si < 60; si++) { var st = document.createElement('i'); st.className = 'rx-star'; var r = Math.random() < .85 ? 1 : 2;
    st.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + r + 'px;height:' + r + 'px;opacity:' + (.3 + Math.random() * .6) + ';--t:' + (2 + Math.random() * 5) + 's;animation-delay:-' + (Math.random() * 5) + 's';
    stage.insertBefore(st, stage.firstChild); }
  var tcv = document.createElement('canvas'); tcv.className = 'rx-tree'; stage.insertBefore(tcv, svg); var tc = tcv.getContext('2d'), TW = 0, TH = 0, sparks = [];
  KEYS.forEach(function (k) { var n = stage.querySelector('.hub-' + k + ' .node'); n.addEventListener('mouseenter', function () { hoverAny = true; }); n.addEventListener('mouseleave', function () { hoverAny = false; }); });
  /* vines of light: 9 intertwined strands (thick at the base, a crown at the top) + roots spreading over the ground */
  var NS_ = 9, NR = 8, TP = [], VINE = [], ROOT = [];
  for (var vk = 0; vk < NS_; vk++) VINE.push({ ph: vk * 40 + Math.random() * 20, tw: (vk % 2 ? 1 : -1) * (380 + Math.random() * 340), wob: Math.random() * 6.28, wa: .12 + Math.random() * .16 });
  for (vk = 0; vk < NR; vk++) ROOT.push({ ps: vk * 45 + (Math.random() - .5) * 20, len: .75 + Math.random() * .6, curl: (Math.random() - .5) * 60 });
  for (var ti = 0; ti < NS_ * 400; ti++) TP.push({ t: 0, k: ti % NS_, u: Math.random(), j: (Math.random() - .5), s: Math.random(), v: .00004 + Math.random() * .00005 });
  for (ti = 0; ti < NR * 95; ti++) TP.push({ t: 1, k: ti % NR, u: Math.pow(Math.random(), .8), j: (Math.random() - .5), s: Math.random(), v: .00005 + Math.random() * .00005 });
  var RAD = Math.PI / 180;
  function sstep(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function tpPos(q, g) {
    if (q.t === 1) {   /* root: runs outward over an elliptical ground plane, thinning toward the tip */
      var rt = ROOT[q.k], th = (g.ang * .5 + rt.ps + rt.curl * q.u) * RAD, L = g.R * 1.25 * rt.len * q.u, sp = (1 - q.u) * 10 * q.j;
      return [g.cx + Math.cos(th) * L + sp, g.bot + Math.sin(th) * L * .16 + q.u * q.u * 10 + sp * .3, (Math.sin(th) + 1) / 2, 1 - q.u * .8];
    }
    var v = VINE[q.k], u = q.u, y = g.bot - (g.bot - g.top) * u;
    var rb = g.R * (.1 + .55 * Math.pow(1 - u, 2.6) + .55 * sstep(.72, 1, u)) * (1 + v.wa * Math.sin(u * 9 + v.wob)), t = (g.ang + v.ph + u * v.tw) * RAD + q.j * .35;
    var thick = .5 + 1.3 * Math.pow(1 - u, 1.5);
    return [g.cx + rb * Math.cos(t) + q.j * 5 * thick, y + q.j * 3, (Math.sin(t) + 1) / 2, thick];
  }
  function tcol(u, t) { if (t === 1) return '120,200,255'; return Math.round(46 + 209 * u) + ',' + Math.round(169 + 40 * u) + ',' + Math.round(232 - 130 * u); }
  window.rxTreeP = TP; window.rxTreeCol = tcol;
  window.rxTreePos = function (q) { var r = stage.getBoundingClientRect(), W = stage.clientWidth, H = stage.clientHeight; return tpPos(q, { cx: r.left + W / 2, top: r.top + H * .03, bot: r.top + H * .9, R: radius(W) * .6, ang: ang }); };
  function thOf(k) { return ((LV[k][1] + ang) % 360 + 360) % 360; }
  function radius(W) { return Math.min(W * .34, 440); }
  function drawTree(now, dt) {
    var W = stage.clientWidth, H = stage.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (W !== TW || H !== TH) { TW = W; TH = H; tcv.width = W * d; tcv.height = H * d; tc.setTransform(d, 0, 0, d, 0, 0); }
    tc.clearRect(0, 0, W, H); var A = 1 - .65 * mix; if (A < .03) return;
    var cx = W / 2, top = H * .03, bot = H * .9, R = radius(W) * .6, rad = Math.PI / 180;
    tc.save(); tc.globalCompositeOperation = 'lighter';
    var g = tc.createLinearGradient(0, bot, 0, top); g.addColorStop(0, 'rgba(46,169,232,0)'); g.addColorStop(.25, 'rgba(46,169,232,' + (.55 * A) + ')'); g.addColorStop(.8, 'rgba(255,209,102,' + (.45 * A) + ')'); g.addColorStop(1, 'rgba(255,209,102,0)');
    tc.strokeStyle = g; tc.lineWidth = 3; tc.shadowColor = '#2ea9e8'; tc.shadowBlur = 18; tc.beginPath(); tc.moveTo(cx, bot); tc.lineTo(cx, top); tc.stroke(); tc.shadowBlur = 0;
    var geo = { cx: cx, top: top, bot: bot, R: R, ang: ang };
    for (var pi = 0; pi < TP.length; pi++) { var q0 = TP[pi];
      if (!noMotion0) { if (q0.t === 0) { q0.u += q0.v * dt; if (q0.u > 1) q0.u -= 1; } else { q0.u -= q0.v * dt; if (q0.u < 0) q0.u += 1; } }
      var pp = tpPos(q0, geo), env = q0.t === 1 ? 1 - q0.u : Math.min(1, (1 - q0.u) * 6) * Math.min(1, q0.u * 30 + .3), tw = .7 + .3 * Math.sin(now * .003 + q0.s * 20);
      var al = (.14 + .8 * pp[2]) * A * env * tw; if (al < .02) continue; var sz = (.7 + 1.5 * pp[2]) * Math.min(1.6, pp[3]);
      tc.fillStyle = 'rgba(' + tcol(q0.u, q0.t) + ',' + al.toFixed(3) + ')'; tc.fillRect(pp[0] - sz / 2, pp[1] - sz / 2, sz, sz); }
    var gg = tc.createRadialGradient(cx, bot, 0, cx, bot, R * 1.3); gg.addColorStop(0, 'rgba(46,169,232,' + (.22 * A) + ')'); gg.addColorStop(1, 'rgba(46,169,232,0)'); tc.fillStyle = gg; tc.fillRect(cx - R * 1.3, bot - R * .3, R * 2.6, R * .6);
    var i;
    if (sparks.length < 60 && Math.random() < .5) sparks.push({ u: 0, ph: Math.random() * 360, sp: .00006 + Math.random() * .00008 });
    for (i = sparks.length - 1; i >= 0; i--) { var q = sparks[i]; q.u += q.sp * dt; if (q.u > 1) { sparks.splice(i, 1); continue; }
      var yy = bot - (bot - top) * q.u, r2 = R * (1 - .55 * q.u), tt = (ang + q.ph + q.u * 640) * rad, xx = cx + r2 * Math.cos(tt), dp = (Math.sin(tt) + 1) / 2;
      tc.fillStyle = 'rgba(220,240,255,' + ((.25 + .7 * dp) * A * Math.sin(Math.PI * q.u)).toFixed(3) + ')'; tc.beginPath(); tc.arc(xx, yy, .8 + 1.8 * dp, 0, 6.283); tc.fill(); }
    tc.restore();
  }
  function place(now, dt) {
    var W = stage.clientWidth, H = stage.clientHeight;
    if (mobile()) { KEYS.forEach(function (k) { var n = stage.querySelector('.hub-' + k + ' .node'); n.style.left = n.style.top = n.style.transform = n.style.zIndex = n.style.opacity = n.style.filter = ''; }); return; }
    mix += ((mode === 'spread' ? 1 : 0) - mix) * Math.min(1, dt / 260);
    if (window.rxIntroDone) appear = Math.min(1, appear + dt / 1400); svg.style.opacity = appear < 1 ? appear : ''; coreEl.style.opacity = appear < 1 ? appear : '';
    var cx = W / 2, R = radius(W);
    KEYS.forEach(function (k) {
      var n = stage.querySelector('.hub-' + k + ' .node'), t = thOf(k) * Math.PI / 180, dep = (Math.sin(t) + 1) / 2, h = LV[k][0];
      var tx = cx + R * (.55 + .45 * h) * Math.cos(t), ty = H * (.08 + .84 * h) + 16 * (dep - .5), sx = W * SPREAD[k][0], sy = H * SPREAD[k][1];
      var x = tx + (sx - tx) * mix, y = ty + (sy - ty) * mix, sc = (.66 + .36 * dep) * (1 - mix) + mix;
      n.style.left = x.toFixed(1) + 'px'; n.style.top = y.toFixed(1) + 'px'; n.style.transform = 'translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
      n.style.zIndex = 3 + Math.round((dep * (1 - mix) + mix) * 4);
      if (cur) { n.style.opacity = n.style.filter = ''; }
      else { n.style.opacity = (((.25 + .75 * dep) * (1 - mix) + mix) * appear).toFixed(2); n.style.filter = (1 - dep) * (1 - mix) > .15 ? 'blur(' + ((1 - dep) * (1 - mix) * 1.8).toFixed(1) + 'px)' : ''; }
    });
    drawTree(now, dt); updateLines();
  }
  function orbit(now) {
    var dt = lastT ? Math.min(50, now - lastT) : 16; lastT = now;
    if (mode === 'tree' && !presenting && !cur && !hoverAny && !noMotion0) {
      if (!window.rxIntroDone || appear < 1) { ang = (ang + dt * 0.0075) % 360; KEYS.forEach(function (k) { prevTh[k] = thOf(k); }); place(now, dt); requestAnimationFrame(orbit); return; }
      ang = (ang + dt * 0.0075) % 360;   /* ~48 s per turn */
      KEYS.forEach(function (k) { var th = thOf(k), pv = prevTh[k]; if (pv != null && pv < 90 && th >= 90 && th - pv < 30) present(k); prevTh[k] = th; });
    }
    place(now, dt); requestAnimationFrame(orbit);
  }
  var noMotion0 = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* panel goes on whichever side of the frozen node has the most room */
  /* panel size follows its content: each module has a preferred width / height; it goes beside the node if that fits,
     otherwise above or below it, otherwise it floats over the centre of the stage */
  var FIT = { a: [620, 420, 1100], b: [560, 420, 900], d: [640, 440, 820], s: [640, 420, 900], p: [440, 420, 580] };
  function fitPanel(k) {
    if (mobile() || k === 'core') return;
    var h = stage.querySelector('.hub-' + k), n = h.querySelector('.node'), pn = h.querySelector('.panel'), s = stage.getBoundingClientRect(), r = n.getBoundingClientRect();
    var L = r.left - s.left, R = s.right - r.right, T = r.top - s.top, B = s.bottom - r.bottom, g = 18, m = s.width * .03, f = FIT[k] || [520, 400, 900], SW = s.width, SH = s.height;
    pn.style.left = pn.style.right = pn.style.top = pn.style.bottom = '';
    function box(x0, x1, y0, y1) { var w = Math.min(f[2], x1 - x0), cx = (x0 + x1) / 2, hh = y1 - y0;
      pn.style.left = Math.max(m, cx - w / 2) + 'px'; pn.style.right = Math.max(m, SW - (cx + w / 2)) + 'px'; pn.style.maxHeight = '';
      if (k === 's') { pn.style.top = y0 + 'px'; pn.style.bottom = (SH - y1) + 'px'; }
      else { pn.style.bottom = 'auto'; pn.style.maxHeight = hh + 'px'; pn.style.top = y0 + 'px'; requestAnimationFrame(function () { var ph = pn.offsetHeight; if (ph < hh) pn.style.top = (y0 + (hh - ph) / 2) + 'px'; }); } }
    if (Math.max(L, R) - g - m >= f[0]) { if (R >= L) box(r.right - s.left + g, SW - m, SH * .05, SH * .95); else box(m, r.left - s.left - g, SH * .05, SH * .95); }
    else if (Math.max(T, B) - g >= f[1]) { if (B >= T) box(m, SW - m, r.bottom - s.top + g, SH * .97); else box(m, SW - m, SH * .03, r.top - s.top - g); }
    else box(m, SW - m, SH * .04, SH * .96);
  }
  var _open = open; open = function (k) { fitPanel(k); _open(k); };

  /* core drifts gently (its lines follow, since they are recomputed every frame) */
  var coreN = stage.querySelector('.hub-core .node');
  (function drift(now) { if (!mobile() && !noMotion0) { var t = now / 1000; coreN.style.translate = (Math.sin(t * .45) * 10).toFixed(1) + 'px ' + (Math.cos(t * .6) * 7).toFixed(1) + 'px'; } else coreN.style.translate = ''; requestAnimationFrame(drift); })(0);

  /* ---------- algorithm visualisations for the three NovaMatch modules ---------- */
  var acv = null, actx = acv && acv.getContext('2d'), acap = document.getElementById('rx-algo-cap'), algo = 'recover', at0 = 0, AW = 0, AH = 0, scene = null;
  var CAPS = { recover: 'Recover · noisy points snap to the road path', represent: 'Represent · PM-Tree keeps the points that matter', translate: 'Translate · road path → planning link, zone, link' };
  var ANAME = { recover: 'Recover', represent: 'Represent', translate: 'Translate', scale: 'Scale' };
  var HCAP = { recover: 'raw points → a trajectory on the road network', represent: 'keep the few points that hold the shape',
    translate: 'detailed roads → planning link · zone · link', scale: 'real data · storage → Linux cluster → outputs' };
  var hT0 = 0;
  function setAlgo(name) { if (algo === name) return; algo = name; hT0 = 0;
    [].forEach.call(document.querySelectorAll('.algo-row .mt'), function (o) { o.classList.toggle('on', o.dataset.algo === name); });
    var nm = document.getElementById('rx-algo-name'), cp = document.getElementById('rx-cap'); if (nm) nm.textContent = ANAME[name]; if (cp) cp.textContent = HCAP[name]; }
  window.rxSetAlgo = setAlgo;
  [].forEach.call(document.querySelectorAll('.algo-row .mt'), function (m) { m.addEventListener('mouseenter', function () { setAlgo(m.dataset.algo); }); });

  /* ---------- holographic sketches: simple, readable, abstract ---------- */
  var hcv = document.getElementById('rx-holo'), hx = hcv && hcv.getContext('2d'), HW = 0, HH = 0, G = null, sparts = [];
  var CY = '#7fd3ff', CYd = 'rgba(127,211,255,', GOLD = '#ffc46b', ORG = '#f0b04a';
  function hResize() { var r = hcv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); HW = r.width; HH = r.height; hcv.width = Math.max(1, HW * d); hcv.height = Math.max(1, HH * d); hx.setTransform(d, 0, 0, d, 0, 0); G = null; }
  function E(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function plen(p) { var L = [0]; for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; }
  function pat(p, L, d) { var i = 1; while (i < L.length - 1 && L[i] < d) i++; var u = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); u = Math.max(0, Math.min(1, u)); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]; }
  function sub(p, L, d) { var o = [p[0]]; for (var i = 1; i < p.length && L[i] < d; i++) o.push(p[i]); o.push(pat(p, L, d)); return o; }
  function pl(p) { hx.beginPath(); p.forEach(function (q, i) { i ? hx.lineTo(q[0], q[1]) : hx.moveTo(q[0], q[1]); }); }
  function glowLine(p, col, w, blur) { hx.save(); hx.shadowColor = col; hx.shadowBlur = blur || 12; hx.strokeStyle = col; hx.lineWidth = w; hx.lineCap = 'round'; hx.lineJoin = 'round'; pl(p); hx.stroke(); hx.restore(); }
  function dot(x, y, r, col, a) { hx.globalAlpha = a == null ? 1 : a; hx.fillStyle = col; hx.beginPath(); hx.arc(x, y, r, 0, 6.283); hx.fill(); hx.globalAlpha = 1; }
  function label(t, x, y, col, al, sz) { hx.fillStyle = col || '#dff1ff'; hx.font = '700 ' + (sz || 11) + 'px -apple-system,Segoe UI,sans-serif'; hx.textAlign = al || 'left'; hx.fillText(t, x, y); }
  function geo() {
    var m = 22, cols = 9, rows = 5, gx = (HW - 2 * m) / (cols - 1), gy = (HH - 2 * m - 18) / (rows - 1), X = function (c) { return m + c * gx; }, Y = function (r) { return m + 14 + r * gy; };
    var route = [[0, 4], [2, 4], [2, 3], [4, 3], [4, 1], [6, 1], [6, 0], [8, 0]].map(function (q) { return [X(q[0]), Y(q[1])]; });
    var L = plen(route), raw = [], n = 26;
    for (var i = 0; i < n; i++) { var q = pat(route, L, L[L.length - 1] * (i + .5) / n), w = Math.random(), e = 5 + (1 - w) * 12; raw.push({ x: q[0], y: q[1], nx: q[0] + (Math.random() - .5) * 2 * e, ny: q[1] + (Math.random() - .5) * 2 * e, w: w }); }
    /* keep the corner-defining points high priority so the kept shape reads clearly */
    route.forEach(function (c) { var b = null, bd = 1e9; raw.forEach(function (p) { var d = Math.hypot(p.x - c[0], p.y - c[1]); if (d < bd) { bd = d; b = p; } }); if (b) b.w = Math.max(b.w, .93); });
    G = { X: X, Y: Y, cols: cols, rows: rows, route: route, L: L, raw: raw };
  }
  function grid(alpha, planOnly) {
    for (var c = 0; c < G.cols; c++) { var pc = c === 0 || c === G.cols - 1; if (planOnly && !pc) continue; hx.strokeStyle = CYd + (alpha * (pc && planOnly ? 2.5 : 1)).toFixed(3) + ')'; hx.lineWidth = planOnly ? 3 : 1; hx.beginPath(); hx.moveTo(G.X(c), G.Y(0)); hx.lineTo(G.X(c), G.Y(G.rows - 1)); hx.stroke(); }
    for (var r = 0; r < G.rows; r++) { var pr = r === 0 || r === G.rows - 1; if (planOnly && !pr) continue; hx.strokeStyle = CYd + (alpha * (pr && planOnly ? 2.5 : 1)).toFixed(3) + ')'; hx.lineWidth = planOnly ? 3 : 1; hx.beginPath(); hx.moveTo(G.X(0), G.Y(r)); hx.lineTo(G.X(G.cols - 1), G.Y(r)); hx.stroke(); }
  }
  function drawRecover(t) {
    grid(.22);
    var ap = E(t / 700), sn = E((t - 1100) / 1100), run = E((t - 2300) / 2300), P = G.raw;
    P.forEach(function (p) { var x = p.nx + (p.x - p.nx) * sn, y = p.ny + (p.y - p.ny) * sn;
      if (sn > 0 && sn < 1) { hx.strokeStyle = 'rgba(255,255,255,.35)'; hx.lineWidth = .8; hx.beginPath(); hx.moveTo(p.nx, p.ny); hx.lineTo(x, y); hx.stroke(); }
      dot(x, y, 3, sn >= 1 ? '#ffffff' : CY, ap * (run > 0 ? .55 : 1)); });
    if (run > 0) { var d = run * G.L[G.L.length - 1], seg = sub(G.route, G.L, d), h = pat(G.route, G.L, d);
      glowLine(seg, '#2ea9e8', 4, 14); dot(h[0], h[1], 6, '#fff'); dot(h[0], h[1], 11, '#2ea9e8', .25); }
    label(t < 1100 ? 'raw GPS points' : run > 0 ? 'trajectory on the road network' : 'snapping to roads…', 14, 16, t < 1100 ? CY : '#ffffff');
  }
  function drawRepresent(t) {
    grid(.1);
    var gw = E((t - 900) / 900), drop = E((t - 2100) / 900), shape = E((t - 3100) / 900), P = G.raw, kept = P.filter(function (p) { return p.w > .72; });
    glowLine(G.route, 'rgba(127,211,255,.18)', 2, 0);
    P.forEach(function (p) { var k = p.w > .72, r = 2.4 + gw * (5 * p.w - 1.6); dot(p.x, p.y, Math.max(1.5, r), k && gw > .5 ? GOLD : CY, k ? 1 : 1 - .85 * drop); });
    if (shape > 0) { hx.globalAlpha = shape; glowLine(kept.map(function (p) { return [p.x, p.y]; }), GOLD, 2.4, 10); hx.globalAlpha = 1; }
    label(t < 900 ? 'all ' + P.length + ' points' : t < 2100 ? 'sized by priority' : kept.length + ' of ' + P.length + ' points keep the shape', 14, 16, t < 2100 ? CY : GOLD);
  }
  function drawTranslate(t) {
    var fine = 1 - E((t - 1300) / 1000), plan = E((t - 1300) / 1000), zon = E((t - 2300) / 900);
    grid(.22 * fine); grid(.12 * plan, true);
    var a1 = 2, a2 = 5, R = G.route;    /* route vertices: 0-1-2 on the bottom arterial region, 5-6-7 on the top */
    var zA = [G.X(1.5), G.Y(1.5), G.X(4.5) - G.X(1.5), G.Y(3.6) - G.Y(1.5)], zB = [G.X(4.5), G.Y(.4), G.X(6.5) - G.X(4.5), G.Y(2.2) - G.Y(.4)];
    [zA, zB].forEach(function (z, j) { if (zon <= 0) return; hx.fillStyle = 'rgba(240,176,74,' + (.18 * zon).toFixed(3) + ')'; hx.strokeStyle = 'rgba(240,176,74,' + (.85 * zon).toFixed(3) + ')'; hx.lineWidth = 1.3;
      hx.setLineDash([4, 3]); hx.fillRect(z[0], z[1], z[2], z[3]); hx.strokeRect(z[0], z[1], z[2], z[3]); hx.setLineDash([]); label('zone ' + (j + 1), z[0] + 6, z[1] + 14, ORG, 'left', 10); });
    var head = [R[0], R[1], [G.X(G.cols - 1) * 0 + R[1][0], R[1][1]]];
    /* planning links the trip really uses: bottom-left start and top-right end */
    var startSeg = [[G.X(0), G.Y(4)], [G.X(2), G.Y(4)]], endSeg = [[G.X(6), G.Y(0)], [G.X(8), G.Y(0)]];
    if (fine > .02) { hx.globalAlpha = fine; glowLine(R, '#2ea9e8', 3.5, 12); hx.globalAlpha = 1; }
    if (plan > 0) { hx.globalAlpha = plan; glowLine(startSeg, '#2ea9e8', 5, 14); glowLine(endSeg, '#2ea9e8', 5, 14); hx.globalAlpha = 1; }
    if (zon > 0) { hx.globalAlpha = zon * (1 - fine); hx.setLineDash([3, 4]); glowLine(R.slice(1, 7), 'rgba(240,176,74,.9)', 2, 6); hx.setLineDash([]); hx.globalAlpha = 1;
      [[R[1], 'enter'], [R[6], 'exit']].forEach(function (m) { dot(m[0][0], m[0][1], 6, '#fff', zon); hx.strokeStyle = ORG; hx.lineWidth = 2; hx.beginPath(); hx.arc(m[0][0], m[0][1], 6, 0, 6.283); hx.stroke(); label(m[1], m[0][0], m[0][1] + 20, '#ffd89a', 'center', 10); }); }
    label(t < 1300 ? 'trajectory on detailed roads' : t < 2300 ? 'planning network: few major links' : 'link → zone → zone → link', 14, 16, t < 2300 ? CY : '#ffd89a');
  }
  function drawScale(t, now) {
    var W = HW, H = HH, T = now / 1000, top = 34, bot = H - 26, mid = (top + bot) / 2;
    var SRC = [['Phone / LBS', '#7fd3ff'], ['Connected vehicles', '#ff8a7a'], ['GPS loggers', '#7ee0c3']], sxp = W * .1;
    SRC.forEach(function (s, i) { var y = top + (bot - top) * (i + .5) / 3; dot(sxp - 34, y - 4, 5, s[1]); label(s[0], sxp - 24, y, '#dff1ff', 'left', 10.5); });
    var cx = W * .38, cw = Math.min(84, W * .12), ch = (bot - top) * .62, cy = mid - ch / 2, lvl = .55 + .25 * Math.sin(T * .6);
    hx.fillStyle = 'rgba(127,211,255,.08)'; hx.fillRect(cx - cw / 2, cy, cw, ch); hx.fillStyle = 'rgba(46,169,232,.35)'; hx.fillRect(cx - cw / 2, cy + ch * (1 - lvl), cw, ch * lvl);
    hx.strokeStyle = CY; hx.lineWidth = 1.4; hx.strokeRect(cx - cw / 2, cy, cw, ch); hx.beginPath(); hx.ellipse(cx, cy, cw / 2, 6, 0, 0, 6.283); hx.stroke();
    label('Large storage', cx, cy + ch + 16, '#dff1ff', 'center', 10.5);
    var gx0 = W * .52, gw = W * .26, cols = 4, rows = 3, bw = gw / cols - 8, bh = Math.min(32, (bot - top - 40) / rows - 8), gy0 = mid - rows * (bh + 8) / 2;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var x = gx0 + c * (bw + 8), y = gy0 + r * (bh + 8), busy = (Math.sin(T * 2.3 + r * 1.7 + c * 2.9) + 1) / 2;
      hx.fillStyle = 'rgba(4,26,55,.9)'; hx.strokeStyle = 'rgba(127,211,255,.45)'; hx.lineWidth = 1; hx.fillRect(x, y, bw, bh); hx.strokeRect(x, y, bw, bh);
      for (var q = 0; q < 4; q++) { var on = Math.sin(T * 6 + q * 1.3 + r * 3 + c * 5) > .1 - busy * .6; hx.fillStyle = on ? GOLD : 'rgba(255,255,255,.12)'; hx.fillRect(x + 5 + q * ((bw - 10) / 4), y + bh - 9, (bw - 10) / 4 - 2, 4); } }
    label('Linux cluster · parallel batch jobs', gx0 + gw / 2 - 4, gy0 + rows * (bh + 8) + 14, '#dff1ff', 'center', 10.5);
    var OUT = ['Matched trips', 'Link volumes', 'Planning inputs'], ox = W * .9;
    OUT.forEach(function (o, i) { var y = top + (bot - top) * (i + .5) / 3; hx.strokeStyle = '#2ea9e8'; hx.fillStyle = 'rgba(46,169,232,.15)'; hx.beginPath(); hx.roundRect ? hx.roundRect(ox - 50, y - 12, 100, 22, 11) : hx.rect(ox - 50, y - 12, 100, 22); hx.fill(); hx.stroke(); label(o, ox, y + 3, '#dff1ff', 'center', 10); });
    if (sparts.length < 70 && Math.random() < .6) { var si = Math.floor(Math.random() * 3), nr = Math.floor(Math.random() * rows), nc = Math.floor(Math.random() * cols), oi = Math.floor(Math.random() * 3);
      sparts.push({ u: 0, col: SRC[si][1], pts: [[sxp - 34, top + (bot - top) * (si + .5) / 3 - 4], [cx - cw / 2, mid + (Math.random() - .5) * ch * .6], [cx + cw / 2, mid + (Math.random() - .5) * ch * .6], [gx0 + nc * (bw + 8) + bw / 2, gy0 + nr * (bh + 8) + bh / 2], [ox - 50, top + (bot - top) * (oi + .5) / 3]], sp: .0045 + Math.random() * .003 }); }
    for (var i = sparts.length - 1; i >= 0; i--) { var P = sparts[i]; P.u += P.sp; if (P.u >= 1) { sparts.splice(i, 1); continue; }
      var sg = P.u * 4, k = Math.min(3, Math.floor(sg)), f = sg - k, A = P.pts[k], B = P.pts[k + 1]; if (k === 1) continue;
      dot(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 2.4, k >= 3 ? '#2ea9e8' : P.col, .9); }
    label('Thousands of terabytes of real mobility data, processed on large storage and a Linux cluster', W / 2, H - 6, '#9fc3e2', 'center', 10);
  }
  function holoFrame(now) {
    requestAnimationFrame(holoFrame);
    if (!hcv || cur !== 'core') return;
    if (Math.abs(hcv.getBoundingClientRect().width - HW) > 1 || !HW) hResize(); if (HW < 2) return;
    if (!G) geo(); if (!hT0) hT0 = now; var t = (now - hT0) % 5200;
    hx.clearRect(0, 0, HW, HH);
    if (algo === 'recover') drawRecover(t); else if (algo === 'represent') drawRepresent(t); else if (algo === 'translate') drawTranslate(t); else drawScale(t, now);
  }
  if (hcv) requestAnimationFrame(holoFrame);
  var scv2 = document.getElementById('rx-scale'), sctx = scv2 && scv2.getContext('2d'), SW2 = 0, SH2 = 0;
  function scaleLoop(now) {
    requestAnimationFrame(scaleLoop);
    if (!scv2 || cur !== 's') return;
    var r = scv2.getBoundingClientRect(); if (r.width < 2) return;
    if (Math.abs(r.width - SW2) > 1 || Math.abs(r.height - SH2) > 1) { var d = Math.min(2, window.devicePixelRatio || 1); SW2 = r.width; SH2 = r.height; scv2.width = SW2 * d; scv2.height = SH2 * d; sctx.setTransform(d, 0, 0, d, 0, 0); }
    var keep = [hx, HW, HH]; hx = sctx; HW = SW2; HH = SH2; hx.clearRect(0, 0, HW, HH); drawScale(0, now); hx = keep[0]; HW = keep[1]; HH = keep[2];
  }
  if (scv2) requestAnimationFrame(scaleLoop);
  [].forEach.call(document.querySelectorAll('.algo-row .mt'), function (m) { m.addEventListener('mouseenter', function () { setAlgo(m.dataset.algo); }); });
  function buildScene() {
    var r = acv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); AW = r.width; AH = r.height; if (!AW || !AH) return false;
    acv.width = AW * d; acv.height = AH * d; actx.setTransform(d, 0, 0, d, 0, 0);
    var path = [], n = 60; for (var i = 0; i <= n; i++) { var u = i / n; path.push([AW * (.06 + .88 * u), AH * (.62 - .28 * Math.sin(u * Math.PI * 1.15) + .1 * Math.sin(u * 9))]); }
    var L = [0]; for (i = 1; i < path.length; i++) L.push(L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    var pts = []; for (i = 0; i < 34; i++) { var k = Math.round((i + .3 + Math.random() * .4) / 34 * n), q = path[Math.min(n, k)], w = Math.random(), e = 4 + (1 - w) * 16;
      pts.push({ x: q[0], y: q[1], nx: q[0] + (Math.random() - .5) * 2 * e, ny: q[1] + (Math.random() - .5) * 2 * e, w: w, k: k }); }
    scene = { path: path, L: L, pts: pts }; return true;
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function line(p, upto) { actx.beginPath(); for (var i = 0; i < p.length && i <= upto; i++) i ? actx.lineTo(p[i][0], p[i][1]) : actx.moveTo(p[i][0], p[i][1]); }
  function roads() {
    actx.strokeStyle = 'rgba(140,190,240,.13)'; actx.lineWidth = 1;
    for (var x = 30; x < AW; x += 46) { actx.beginPath(); actx.moveTo(x, 0); actx.lineTo(x + 18, AH); actx.stroke(); }
    for (var y = 24; y < AH; y += 40) { actx.beginPath(); actx.moveTo(0, y); actx.lineTo(AW, y - 10); actx.stroke(); }
    actx.strokeStyle = 'rgba(140,190,240,.25)'; actx.lineWidth = 3; line(scene.path, 1e9); actx.stroke();
  }
  function glow(col, w, upto) { actx.save(); actx.shadowColor = col; actx.shadowBlur = 14; actx.strokeStyle = col; actx.lineWidth = w; actx.lineCap = 'round'; actx.lineJoin = 'round'; line(scene.path, upto); actx.stroke(); actx.restore(); }
  function algoFrame(now) {
    requestAnimationFrame(algoFrame);
    if (cur !== 'core' || !acv) return;
    if (!scene || acv.getBoundingClientRect().width !== AW) { if (!buildScene()) return; }
    if (!at0) at0 = now; var t = (now - at0) % 5200, P = scene.pts, i, p;
    actx.clearRect(0, 0, AW, AH); roads();
    if (algo === 'recover') {
      var sn = ease((t - 1200) / 1400), dr = ease((t - 2400) / 1600);
      for (i = 0; i < P.length; i++) { p = P[i]; var x = p.nx + (p.x - p.nx) * sn, y = p.ny + (p.y - p.ny) * sn;
        if (sn > 0 && sn < 1) { actx.strokeStyle = 'rgba(255,255,255,.25)'; actx.lineWidth = .8; actx.beginPath(); actx.moveTo(p.nx, p.ny); actx.lineTo(x, y); actx.stroke(); }
        actx.fillStyle = sn >= 1 ? '#fff0cf' : 'rgba(150,210,245,' + ease(t / 600) + ')'; actx.beginPath(); actx.arc(x, y, 3, 0, 6.283); actx.fill(); }
      if (dr > 0) glow('#2ea9e8', 3.5, Math.round(dr * (scene.path.length - 1)));
    } else if (algo === 'represent') {
      var TH = [-1, .43, .7, .89], li = Math.min(3, Math.floor(t / 1200)), thr = TH[li], kept = [];
      for (i = 0; i < P.length; i++) { p = P[i]; var on = p.w > thr; if (on) kept.push(p);
        actx.fillStyle = on ? 'rgba(255,205,120,.95)' : 'rgba(150,210,245,.18)'; actx.beginPath(); actx.arc(p.x, p.y, 2 + 4.5 * p.w, 0, 6.283); actx.fill(); }
      actx.save(); actx.shadowColor = '#ffc46b'; actx.shadowBlur = 10; actx.strokeStyle = 'rgba(255,196,107,.8)'; actx.lineWidth = 1.6; actx.beginPath();
      kept.forEach(function (q, j) { j ? actx.lineTo(q.x, q.y) : actx.moveTo(q.x, q.y); }); actx.stroke(); actx.restore();
      acap.textContent = li ? 'Represent · PM-Tree layer ' + (4 - li) + ' · ' + kept.length + ' of ' + P.length + ' points keep the shape' : 'Represent · all ' + P.length + ' points, sized by priority';
    } else {
      var n = scene.path.length - 1, a1 = Math.round(n * .36), a2 = Math.round(n * .66), zx = scene.path[a1][0], zw = scene.path[a2][0] - zx;
      var zs = [[zx - 30, AH * .12, zw * .55 + 30, AH * .76], [zx + zw * .55, AH * .12, zw * .45 + 30, AH * .76]], pr = ease(t / 3200), up = Math.round(pr * n);
      zs.forEach(function (z, j) { var lit = up > a1 + (a2 - a1) * j / 2; actx.fillStyle = lit ? 'rgba(240,176,74,.22)' : 'rgba(240,176,74,.06)'; actx.strokeStyle = 'rgba(240,176,74,' + (lit ? .8 : .3) + ')'; actx.lineWidth = 1.2;
        actx.fillRect(z[0], z[1], z[2], z[3]); actx.strokeRect(z[0], z[1], z[2], z[3]); actx.fillStyle = 'rgba(255,220,160,.9)'; actx.font = '700 10px sans-serif'; actx.fillText('TAZ ' + (j + 1), z[0] + 6, z[1] + 14); });
      glow('#2ea9e8', 4, Math.min(up, a1)); if (up > a2) { actx.save(); actx.beginPath(); actx.rect(scene.path[a2][0], 0, AW, AH); actx.clip(); glow('#2ea9e8', 4, up); actx.restore(); }
      [a1, a2].forEach(function (k, j) { if (up < k) return; var q = scene.path[k]; actx.fillStyle = '#fff'; actx.strokeStyle = '#f0b04a'; actx.lineWidth = 2; actx.beginPath(); actx.arc(q[0], q[1], 5, 0, 6.283); actx.fill(); actx.stroke();
        actx.fillStyle = '#ffd89a'; actx.font = '700 10px sans-serif'; actx.fillText(j ? 'exit' : 'enter', q[0] - 12, q[1] + 18); });
      actx.fillStyle = 'rgba(220,240,255,.85)'; actx.font = '700 11px sans-serif'; actx.fillText('link  →  zone  →  link', 12, AH - 12);
    }
  }

  var _o2 = open; open = function (k) { if (k === 'core') { setAlgo('recover'); hT0 = 0; } _o2(k); };

  /* ---------- presenter: as each module reaches the front it opens by itself; any input spreads everything out ---------- */
  var IDLE = 3500, idleT = null, presT = null, algoT = [], seen = {};   /* once every module has been presented with no input, the intro replays */
  window.rxTreeReset = function () { stopPresent(); appear = 0; seen = {}; coreShown = false; prevTh = {}; mode = 'tree'; };
  function present(k) {
    if (presenting) return;
    if (k === 'a' && !coreShown) { coreShown = true; presentOne('core', 3 * 5200, function () { presentOne('a', 4800); }); return; }
    if (k === 'a') coreShown = false;
    presentOne(k, 4800);
  }
  function presentOne(k, dur, then) {
    presenting = k; open(k);
    if (k === 'core') algoT = ['represent', 'translate'].map(function (a, i) { return setTimeout(function () { setAlgo(a); }, 5200 * (i + 1)); });
    presT = setTimeout(function () { close(); presenting = null; algoT.forEach(clearTimeout); algoT = []; seen[k] = 1;
      if (mode === 'tree' && ['core', 'a', 'b', 's', 'd', 'p'].every(function (q) { return seen[q]; }) && window.rxReplay) { seen = {}; setTimeout(function () { if (mode === 'tree' && !presenting) { window.rxReplay(); } }, 1500); return; } if (then && mode === 'tree') setTimeout(then, 500); }, dur);
  }
  function stopPresent() { if (presenting) { clearTimeout(presT); algoT.forEach(clearTimeout); algoT = []; presenting = null; close(); } }
  function backToTree() { if (stage.querySelector('.hub:hover')) { idleT = setTimeout(backToTree, IDLE); return; } close(); mode = 'tree'; prevTh = {}; }
  ['mousemove', 'mousedown', 'wheel', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { seen = {}; stopPresent(); mode = 'spread'; clearTimeout(idleT); idleT = setTimeout(backToTree, IDLE); }, { passive: true });
  });
  var hk = (location.hash || '').slice(1); if (['core','a','b','d','p','s'].indexOf(hk) >= 0) { mode = 'spread'; setTimeout(function () { open(hk); }, 300); }

  /* connection lines from the core to each node, with travelling pulses (paths update every frame) */
  var NS = 'http://www.w3.org/2000/svg', COL = { a: '#2ea9e8', b: '#f0b04a', d: '#7ee0c3', p: '#b39dff', s: '#ffd166' }, PATH = {};
  ['a', 'b', 'd', 'p', 's'].forEach(function (k) {
    var p = document.createElementNS(NS, 'path'); p.setAttribute('id', 'rxp-' + k); p.setAttribute('stroke', COL[k]); p.setAttribute('data-k', k); svg.appendChild(p); PATH[k] = p;
    for (var i = 0; i < 2; i++) {
      var dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', '2.6'); dot.setAttribute('fill', COL[k]); dot.setAttribute('data-k', k); dot.setAttribute('style', 'filter:drop-shadow(0 0 4px ' + COL[k] + ')');
      var am = document.createElementNS(NS, 'animateMotion'); am.setAttribute('dur', (3.2 + i * .4) + 's'); am.setAttribute('begin', (i * 1.6) + 's'); am.setAttribute('repeatCount', 'indefinite');
      var mp = document.createElementNS(NS, 'mpath'); mp.setAttribute('href', '#rxp-' + k); mp.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#rxp-' + k); am.appendChild(mp); dot.appendChild(am); svg.appendChild(dot);
    }
  });
  function updateLines() {
    var st = stage.getBoundingClientRect(), cn = stage.querySelector('.hub-core .node'), cr = cn.getBoundingClientRect(), c = [cr.left - st.left + cr.width / 2, cr.top - st.top + cr.height / 2];
    ['a', 'b', 'd', 'p', 's'].forEach(function (k) {
      var n = stage.querySelector('.hub-' + k + ' .node'), r = n.getBoundingClientRect(), x = r.left - st.left + r.width / 2, y = r.top - st.top + r.height / 2;
      var c0 = [st.width / 2 + (c[0] - st.width / 2) * mix, y + (c[1] - y) * mix], mx = (c0[0] + x) / 2;
      PATH[k].setAttribute('d', 'M' + c0[0].toFixed(1) + ',' + c0[1].toFixed(1) + ' C' + mx.toFixed(1) + ',' + c0[1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + y.toFixed(1) + ' ' + x.toFixed(1) + ',' + y.toFixed(1));
    });
  }
  requestAnimationFrame(orbit);

  /* background: drifting points with faint links, light parallax toward the cursor */
  var cv = document.getElementById('rx-bg'), ctx = cv.getContext('2d'), W, H, dpr, pts = [], mx = 0, my = 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() { var r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(110, W * H / 14000)); pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18, z: .4 + Math.random() * .8 }); }
  document.getElementById('rx').addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / W - .5; my = (e.clientY - r.top) / H - .5; });
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) { var p = pts[i]; p.x += p.vx; p.y += p.vy; if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20; }
    for (i = 0; i < pts.length; i++) {
      var a = pts[i], ax = a.x - mx * 18 * a.z, ay = a.y - my * 18 * a.z;
      for (var j = i + 1; j < pts.length; j++) { var b = pts[j], bx = b.x - mx * 18 * b.z, by = b.y - my * 18 * b.z, dd = (ax - bx) * (ax - bx) + (ay - by) * (ay - by);
        if (dd < 12000) { ctx.strokeStyle = 'rgba(120,190,245,' + (0.12 * (1 - dd / 12000)).toFixed(3) + ')'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); } }
      ctx.fillStyle = 'rgba(160,215,250,' + (0.25 + 0.35 * a.z).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(ax, ay, 0.8 + a.z, 0, 6.283); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  size(); frame(); window.addEventListener('resize', size);
})();
</script>
<script>
/* Intro (auto-play): a galaxy of observations -> gathers onto a small road network -> sized by priority
   -> flows along trajectories -> streams downward into the NovaMatch tree. 2D canvas. */
(function () {
  var sec = document.getElementById('ix'), cv = document.getElementById('ix-cv'); if (!sec || !cv) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.rxIntroDone = true; sec.style.display = 'none'; return; }
  var EMB = document.documentElement.classList.contains('rx-embed');
  if (!EMB) try { if (sessionStorage.getItem("rx-skip-intro")) { sessionStorage.removeItem("rx-skip-intro"); window.rxIntroDone = true; sec.style.display = "none"; document.body.classList.remove("ix-lock"); return; } } catch (e) {}
  document.body.classList.add('ix-lock');
  var ctx = cv.getContext('2d'), W, H, dpr, GAL = null, GALR = 1, HAZE = null, BR = [], SPR = null, CR = [], CC = [], COS = [], P = [], T = [], dust = null, trail = null, tctx, net = [], done = false, t0 = 0, last = 0, scene = -1;
  var CCR = [[20,324,20,322,18,319,3,312],[191,599,201,587,212,578,235,565],[25,785,28,787,31,788,36,785],[387,941,379,946,375,949,371,957],[721,932,718,923,718,916],[273,670,258,691,257,696,255,713],[336,738,322,749,318,750,314,749,311,745,309,740,309,735],[8,757,1,740,-1,739,-4,738,-18,747,-20,747,-22,741,-25,745,-31,750],[80,260,75,246,73,244,72,243,69,244,54,255],[17,750,23,776,25,785],[335,131,330,125,329,117,330,112,336,103,336,98,335,93,330,84,328,78],[604,667,617,648,624,636,628,634],[411,902,401,879,384,861],[213,314,210,324,205,333,202,338,178,354],[-37,340,-34,340,-32,342,-13,374,-9,378,-5,379,1,378,3,376,7,372,11,364,16,350],[638,869,627,889,623,893,610,898,605,903,600,911],[224,653,208,629],[87,422,93,419],[541,696,536,694,532,696,528,699,526,705],[572,754,541,696],[590,650,560,674,559,677],[205,767,157,806],[537,827,537,840,537,849,539,855,542,861,551,872],[692,955,629,1002,573,1046,543,1069,497,1105,471,1124,363,1207,347,1217,334,1227,320,1230,310,1237,294,1241],[-148,220,-139,234,-132,241,-123,247,-115,249,-109,250,-86,248,-66,252,-51,253,-41,252,-28,250,-14,254,-5,255,19,252,22,253,36,258,41,258,54,255],[92,661,104,665,106,665,114,660,125,650,127,648,129,643,133,618,136,612],[27,660,26,665,26,672,28,676,38,692,40,694,46,697,52,696],[552,769,528,714,526,710,526,705],[246,597,243,590,245,577,248,570,256,561,259,560,264,560,268,563],[201,9,200,0,200,-3,208,-25,208,-29,202,-51,198,-57,194,-57,193,-57,181,-51],[254,-1,257,5,259,6,269,8,276,11,286,11,289,12,297,19,301,22],[267,64,269,58,273,45,276,42,278,41,296,38,301,32,302,27,301,22,312,18],[-102,310,-69,316,-36,326,-16,334,16,350,35,365],[526,789,539,822],[519,856,548,906,548,908],[275,611,284,633,286,640,284,646,274,657,272,662,273,670,285,683,293,695,298,707],[221,590,192,618],[502,777,524,760,527,754],[505,806,502,796,501,790,502,777],[708,899,709,897,746,867],[377,584,370,598,365,621,354,643,352,648,351,657,348,665,343,672,312,696],[98,461,112,467,120,461,125,450],[560,828,556,839,531,876],[589,773,553,802],[40,668,46,652,48,638],[659,666,634,685,617,648],[387,941,399,968],[490,819,488,822,486,828,483,833,478,836,470,839,464,843,462,847,458,860,455,865,422,890,411,902,398,908,392,913,388,919,386,930,387,941],[139,-39,153,-26,157,-21,167,-3,168,0,169,5,170,9,176,26],[390,719,387,714,383,710,380,710,374,711,370,709,367,706,364,699],[309,583,306,586,275,611,234,641,224,653,209,677,201,685,193,689,179,686,170,691,167,694,166,696],[301,508,300,517,306,524,307,526,307,531,305,534,300,534,278,527],[224,8,232,7,245,2,347,-39],[2,808,16,846],[557,895,548,908,545,912,541,913,524,935,521,940,515,945],[345,801,341,819,336,827,332,831,280,867,268,876,262,883,254,892,244,905,234,916,200,949],[174,223,189,216,198,214],[321,575,325,585,327,586,339,584,349,585],[234,916,244,930,249,934,258,938,268,937,273,935,283,925,292,915,301,910,362,884,370,878,377,870,388,854,391,847,394,837,401,811],[98,461,92,510,90,525,91,548,94,592,97,619,97,627,93,645,92,661,92,665],[112,467,128,487,136,488],[94,592,121,584],[119,784,111,781,93,780,86,781,80,784,74,809,67,856,55,878,55,885],[601,664,566,693],[544,776,536,757,532,754,527,754,510,715],[261,938,260,955,258,962,256,967,248,979,245,982,242,984,235,984,230,981,224,974,219,973,217,973,212,977],[539,822,539,824,519,856,517,858,492,895,488,901,481,907,478,915],[48,946,8,974,2,979,-20,1006,-25,1010,-34,1016,-39,1019],[478,915,485,933,485,942,482,946,478,948],[478,948,466,948,458,950,454,952,446,959,425,988,367,1032],[445,873,448,883,451,901,453,908],[453,908,458,912,463,914,469,912,474,913,478,915],[575,835,540,889,532,894,525,903,510,924,506,928],[725,825,721,828,706,854],[555,825,560,819,542,777],[287,583,281,576,273,567,268,563],[502,777,498,765,498,759,500,751,505,746],[628,634,647,676],[459,469,456,462,428,447,418,439,415,434,409,407,406,401,386,384,370,370],[667,682,586,744],[47,732,52,757],[427,689,421,678,420,670,423,647],[423,647,443,651],[492,895,510,939,515,945,519,954,521,958,524,959,526,959,537,954],[62,274,39,220],[161,199,114,235,107,241,62,274],[208,292,202,297,199,302,196,311,193,322,192,325,188,330,184,333],[343,754,332,728,328,722],[285,683,289,677,294,674,316,662],[192,733,153,766],[26,228,22,232,19,238,18,241,19,252],[592,844,570,877,557,895],[321,575,318,570,308,565,286,559,281,559,277,562,273,567],[678,757,664,773],[471,818,472,794,478,768,479,747,478,731,476,721,473,712,470,703,454,669],[371,957,367,963,360,969,355,969,351,967,348,964,346,962],[91,168,81,144,80,139,80,132,81,124],[54,449,61,465,64,468,66,469,70,468,93,448,101,447],[377,584,410,620],[446,959,451,967,464,972,470,981,475,995,502,1023,509,1028,525,1035,529,1037,532,1042,543,1069],[325,985,338,1020],[192,733,197,743,205,767,210,775,236,837],[709,779,705,787],[391,459,379,475,378,479,380,512,376,530],[10,347,16,330,20,324,27,324,36,327,41,327,47,326],[8,974,6,968,4,961,5,944,5,940],[271,753,275,732,275,726,272,722,268,718,262,714,251,712,248,709,242,697],[652,727,627,746,606,783],[62,274,50,283,46,285,40,285,13,281,10,279,6,272,5,254],[182,239,165,253,161,254,156,252,135,236,126,225,101,166,100,164,98,164,91,168,73,182],[128,115,129,105,131,100,133,96,136,91,162,67,172,59,207,39,245,2],[309,583,321,575,356,548],[476,253,455,269,450,268,437,259,435,258,428,258,424,260,385,290],[476,721,471,723,467,724,452,720,439,722,424,730,415,737,411,742,410,746,410,750,415,763,417,766,420,768,423,768,431,765,465,765,472,764,478,761],[600,848,581,877,586,883,587,887,581,897],[590,740,583,724,559,680,559,677],[545,597,517,619],[453,908,444,918,427,930,421,937,405,962,399,968,393,973,371,986,357,996,346,1015,329,1024,322,1023,310,1018,303,1016,298,1015,291,1019,286,1026,284,1030,281,1048,279,1054,269,1074,266,1078,256,1087],[545,597,549,593],[648,722,651,716,652,712,652,709,648,697],[61,996,58,998,48,994,44,994,42,995,8,1023],[471,1124,470,1114,470,1110,476,1094,477,1085,453,1026,452,1019,453,1012,456,1004,461,998,473,990],[612,677,574,708],[705,787,701,795],[379,531,379,537,379,541,371,558,370,564],[124,260,124,256,114,235],[226,611,225,605,223,590,221,590],[354,643,350,641,346,641,343,639,336,634,332,629],[755,886,727,908],[96,708,95,711,94,714,82,721,47,732,32,738,-68,815,-160,885,-228,940,-299,994],[772,965,756,968,748,967],[114,235,99,224,85,211,62,157,59,154,50,151,44,151,27,162],[207,39,217,61],[168,796,169,796,182,829,182,833],[25,785,22,795,-31,832],[548,908,549,914,550,918,551,923,548,929,548,933,550,939,551,942,559,952,589,982,591,985,591,990,589,1006,590,1011,598,1027],[708,943,726,985],[624,692,583,724],[350,708,371,694,373,691,375,686,375,682,375,678,373,670,373,664,375,659,377,656,382,653,394,656,398,655,401,653,407,646,410,644,413,644,423,647],[526,705,524,705,490,730,478,731],[807,882,813,870,803,860],[503,76,511,70,514,69,517,70,523,73,527,77,533,89,540,99,576,142,580,144,587,146],[426,-6,430,9,430,12,430,19],[788,864,791,857,800,844,788,834],[494,293,544,250,547,245,550,234,552,227,557,223,593,214],[719,311,726,328,734,343,739,348,743,350,752,352,761,348],[881,255,857,208,849,184,849,171,849,162,850,153,852,146,855,141,862,131],[989,943,1001,916,1005,914,1007,914,1010,916,1018,923,1031,925,1034,928,1039,937,1058,980],[902,963,876,1016,867,1032,848,1060],[881,255,914,228,917,227,925,225,927,223,929,219,930,211,928,207,910,165],[750,831,757,815,763,809],[856,740,881,703],[1015,347,1013,340,995,310,991,304,970,292,964,285,960,280,950,258],[722,517,739,504,783,469,796,459],[601,535,621,520,633,515,681,501,689,497,708,484],[834,905,792,960],[985,301,981,310,979,317,980,322,982,327],[606,246,611,243,614,242,622,251,626,250,629,247,634,223,641,209,642,205,643,200,645,180,646,178],[799,820,822,786],[896,958,834,905,810,885,790,867],[953,524,958,535,966,546,966,551],[946,136,943,129],[921,55,923,55,927,54,934,54,936,52,941,45],[790,867,750,831],[642,289,662,331],[790,867,778,880,761,901],[591,187,614,173,618,169,621,161,623,153,629,64,630,55,631,48,636,37,643,28,661,13],[714,130,708,136],[707,472,717,466,723,464,732,464,740,466,743,466,749,464,761,454,778,461,782,467,783,469],[902,963,916,944,919,945,931,954],[573,471,599,452,612,447,617,446,622,448,636,458,641,458,652,451,686,432],[778,111,786,130,789,134,793,134,797,133,846,94],[895,616,888,606,879,586],[725,90,714,51,714,46,718,36],[773,792,812,759],[964,389,981,432],[723,150,827,76,832,75,840,79,846,79,852,75,857,70,858,67,862,56,863,50,862,45,858,38,848,27,825,10,808,-5],[963,886,955,854,953,842,953,839],[778,856,788,834],[822,258,826,266,828,271,828,277,827,284,813,314,811,320,811,330],[660,276,658,262,656,255],[699,689,693,692,677,705],[699,689,704,698,709,709,725,752,730,761],[832,75,834,68,834,65,833,60,828,50,823,43],[747,780,763,809,764,814,766,845,767,846],[767,846,765,850,746,867],[742,779,733,759],[802,733,786,743,780,727],[924,981,915,1001,914,1004,913,1010,905,1030],[865,428,864,420,859,414,857,410,857,406,857,402,858,399,866,385,868,377,869,370,868,361,867,352,862,338,861,336],[821,983,809,1001,807,1005],[897,929,900,922],[677,285,720,253,725,250,730,250,735,252,738,254,748,266],[995,310,1003,299,1013,287,1049,260],[948,658,943,647],[544,403,654,357],[668,112,657,85,651,76,645,70,641,68,636,66,629,64],[977,1028,991,995],[877,821,897,791],[656,549,660,572],[865,932,847,959,845,964,845,968],[885,998,870,991,833,958],[733,759,709,779],[818,860,809,852],[817,554,811,540,798,523],[1043,505,1047,502,1065,467,1075,445,1078,436,1079,425,1078,416,1077,409,1053,345,1049,335,1047,327,1048,319,1056,293,1058,285,1057,279,1039,234,1035,229,1030,226,1026,225,1021,225,1017,227,957,273],[933,560,938,565,941,569,951,594,953,598,958,602,964,603,966,602,994,579],[894,732,881,703,875,688,865,669],[1012,350,1019,379,1019,383,1019,387,1018,391,995,415],[641,328,627,339,618,344],[919,450,910,457,908,459,907,462,907,484,902,502],[255,523,222,554,201,577,190,591,178,611],[921,55,915,56,900,70,896,69,893,66],[880,944,864,973,860,970],[624,131,637,131,645,128,650,125,696,90],[703,105,732,84],[825,10,829,0,831,-2,837,-7,856,-31,864,-39],[540,99,530,114,506,136,484,144,474,146,439,174],[762,486,767,493,771,496,773,499,779,512,780,519,784,533],[698,269,691,246,690,236,689,231,676,214,673,210,668,197],[931,423,919,439,919,444,919,450,935,489],[928,416,931,423],[684,62,687,54,688,44,687,19,688,12,692,4,707,-12,712,-21],[970,707,1003,680,1008,675,1009,670,1010,664,1010,658,1001,621],[852,920,870,894],[1027,163,1000,185,988,198,985,200,980,200,975,197,972,194,970,188,968,178,966,171,963,163,953,150,946,136],[885,861,840,825],[537,288,497,201,494,190,495,140,492,131,482,110],[781,785,741,676,738,664,738,631,739,627,748,614,755,602],[823,896,828,886,835,876],[756,225,778,198,790,185,797,180,804,176,815,172,849,171],[862,131,842,86,840,79],[724,515,707,472,694,442,690,444],[954,1007,967,982],[694,442,720,421,723,418,724,411,722,403],[810,885,805,895,784,923,774,931],[739,562,743,560,747,561,750,560,756,556,764,551,784,533,794,527,798,523],[798,523,801,517,803,509,803,505,801,498,799,494,790,483,783,469],[698,326,693,314,691,309,677,285,674,281,667,277,660,276,655,279,630,300],[856,978,850,1000],[405,27,399,32,393,34],[835,439,837,448,840,453],[911,811,909,806,887,778],[400,14,413,45,421,51],[842,883,831,871],[848,916,818,958,810,975],[933,560,932,551,932,545,933,541,936,536,966,515,976,512],[616,524,625,539,632,547,640,551,647,550,663,546,720,513],[866,127,862,131],[810,452,795,413,785,398,783,392,782,387,784,381,814,355],[790,302,800,293,806,291,811,292,820,300],[782,950,823,896],[699,689,691,672],[997,770,1002,763,1027,744],[875,912,865,902],[887,950,897,929],[717,800,742,779],[742,196,727,200,717,208,714,214,715,219,716,224,719,227],[791,914,777,882],[318,451,322,444],[322,444,330,425,341,388],[320,435,317,442],[317,442,304,466],[304,466,301,471],[303,477,307,470],[307,470,318,451],[254,531,260,525],[281,498,272,506],[300,474,288,489,281,498],[286,499,297,486,303,477],[104,428,117,437,129,444,177,475,195,485],[553,605,561,614],[299,508,304,493],[323,450,324,447],[319,458,323,450],[256,516,243,528,238,530,230,531],[213,515,213,505,213,501,215,499,219,495,228,494],[177,475,194,488,200,494,204,501,207,511],[-37,332,-30,333,-25,336,-16,339,-10,342,-3,345,10,353,13,357],[52,90,55,92,59,92,67,86,77,82,80,77,86,74,89,71,91,66,91,60,90,56,87,53],[446,33,449,25,459,14,462,10,463,6,463,2,462,-3,452,-26],[902,502,903,505,905,510,956,475,965,473,968,471,969,468,970,464,970,460,968,457,966,455,962,451,957,449,953,446,952,442,952,439,955,429,955,426,950,414,949,412,946,412,943,413,931,423],[907,479,899,483,894,493,889,505,888,520,886,521],[444,331,461,324,467,324,472,325,476,328,481,334,486,347,491,366,501,390,501,397,499,401,485,412,483,415,482,421,482,425,483,428,497,443,501,444,504,443,516,433,518,431],[488,434,503,422],[516,433,513,430,509,428],[364,527,368,533,368,536,365,540],[308,480,312,474],[312,474,319,458],[870,894,872,889],[872,889,904,818,906,815,909,812,914,811,920,813,924,816,931,823,934,825,945,829,952,836,953,839,957,837,1009,795],[924,981,930,968],[309,583,300,585,276,583,265,586,260,588,226,611,217,620,169,672],[149,687,146,705],[146,705,141,735,140,752,139,772,140,799,144,824,152,852,170,908,206,1012,221,1059],[154,682,160,663,165,647,171,633,177,621],[150,702,154,682],[796,872,812,847],[580,748,508,803,490,819],[586,744,580,748],[601,790,575,835],[606,783,601,790],[496,439,505,431],[370,370,368,372,366,381,370,425,372,438,375,443,379,451,391,459,422,476,424,479,430,492],[68,339,44,359],[44,371,42,368,41,364,44,359],[44,359,35,365],[141,609,143,606,148,591,155,583,164,578,169,580,178,590],[136,612,141,609],[536,694,538,691,540,692,541,696],[532,4,505,24,494,34,483,44,463,66,450,83,436,104,426,121,414,144,404,167,396,190,331,406,324,427,320,435],[278,508,286,499],[260,525,278,508],[261,517,255,523],[272,506,261,517],[268,505,262,510],[262,510,256,516],[301,471,299,473],[276,497,268,505],[-30,502,-30,506,-13,513,-2,520,2,525,7,537],[741,753,745,750],[796,716,801,712,805,711,826,714,844,710,856,705,859,700,861,697,862,690,862,682,863,674,868,664,874,657,881,651,889,633,890,627],[517,422,513,423,505,421,503,422],[199,131,199,136,200,138,202,138,203,137,203,134,202,131,195,129,193,130,189,131,147,163],[92,665,92,670],[478,455,496,439],[167,675,155,687],[139,708,116,741,110,754,108,767,104,825,103,834,99,845,96,852,92,858,84,864,55,885,49,890,47,893,43,902,41,908,41,912,42,919,44,930,61,996,79,1096,112,1261,143,1405,146,1415,164,1459],[169,672,167,675],[140,706,139,708],[706,320,776,271],[702,323,706,320],[941,951,943,946],[936,957,938,956,941,951],[943,946,945,941,945,937,944,932,941,928],[377,584,420,591,470,607],[503,422,506,423,507,426,505,431],[261,497,261,501],[217,305,211,299],[195,73,193,71,189,65,185,62,182,61,175,64,174,63,172,59],[104,428,105,426],[646,340,630,300,594,218,593,214,591,187,587,146,587,133,587,127,593,104,606,75,607,70,607,66,606,59,598,43],[654,357,702,323],[776,271,910,165,944,137,960,126,991,102,998,93],[776,271,759,232,742,196,714,130,671,32,651,-6,649,-9,641,-17,637,-22,633,-34,629,-52],[998,93,980,65,968,48,960,42,948,37,943,33,940,30,934,14,931,11,925,8,911,-5],[1129,421,1091,325,1053,225,1027,163,998,93],[1021,612,1001,621,992,626,948,658],[799,457,835,439,846,432],[796,459,799,457],[726,810,725,813,724,821,724,823,725,825],[725,825,726,817,728,812],[92,670,92,695],[785,957,774,931],[998,93,1006,79,1011,73,1102,0,1123,-17,1128,-24,1173,-102],[108,44,106,37,98,14,92,-12,79,-53,77,-61,72,-82,69,-90,66,-94,9,-133,4,-138,1,-143,-3,-151,-17,-182],[357,89,357,80,355,61,356,54,358,47,362,42,365,40,377,31],[357,96,357,89],[83,51,75,45,71,39,63,-6],[87,53,83,51],[426,146,418,127],[377,31,363,1,331,-76,285,-190],[657,901,665,899],[667,899,673,898],[748,967,744,964,735,950,725,929],[812,847,814,843],[834,817,874,761,923,692,948,658],[814,843,825,829],[796,716,774,658,757,609],[596,552,598,547],[598,547,601,535],[726,985,742,974,748,967],[391,522,449,478],[92,695,94,700,96,708],[784,1002,777,986,774,976,772,965,770,937,771,933],[37,463,32,450,28,447,25,446,19,446,14,448,0,459,-4,459,-7,457,-8,455,-10,450,-11,446,-9,444,-4,439,-3,435,1,431,1,429,0,423,-8,415,-11,413,-12,414,-18,422],[709,779,677,705,632,607,616,589,605,573,595,555],[879,586,877,579],[862,553,853,543,845,534,838,516],[866,557,862,553],[877,579,873,568,866,557],[270,499,265,494,265,491,265,486],[266,483,273,463,275,456],[321,512,315,509,306,506,303,500,304,493],[208,484,206,488],[208,484,198,481,176,472,122,437],[-32,138,-28,139,-22,141,-18,141,-17,140,-13,136,-6,132,2,123,18,112,19,107,22,102,24,99,29,97],[29,97,34,96,46,87,50,88,52,90],[52,90,49,91,36,100,29,97],[92,695,117,697,139,696],[321,512,327,514],[299,508,301,508],[209,489,235,496],[200,278,199,274],[184,333,181,335,180,333,179,332,180,330,181,330,184,333],[209,489,208,484],[211,299,213,309,213,314],[601,535,556,432,534,380,509,324,494,293,426,146],[595,555,596,552],[899,969,902,968,907,968],[199,274,196,268],[196,268,184,245],[208,293,205,288],[-42,618,-33,628,-27,632,-4,643,40,668,92,695],[370,564,369,566],[369,566,369,572,373,579,377,584],[331,516,333,516],[327,514,329,515],[304,493,308,480],[209,519,210,531,210,539,209,548,206,558],[330,431,337,406,341,388],[341,388,352,352],[206,558,204,566,201,571],[201,571,190,587,178,611],[324,447,327,441,330,431],[178,611,167,633],[299,473,276,497],[301,471,300,474],[167,633,160,650,149,687],[352,352,399,194,417,150,424,135,444,103,462,78,478,58,497,41,535,11],[235,565,242,561,248,555,253,546,256,536],[256,536,261,501],[387,533,426,546],[517,619,516,621],[516,621,466,660,427,689,391,718,318,774,229,843,190,917,190,923,212,977,223,1009,224,1017,230,1042,234,1049,246,1063,256,1087,261,1102],[160,695,166,696,173,703,176,706,192,733,194,735,205,739,271,753,306,766,318,774,333,791,340,797,345,801,352,804,361,806,423,814,471,818],[471,818,539,822,548,823,555,825,609,853,614,853,625,850,628,850,631,853,634,858,646,892,648,896,650,898,652,900,657,901],[139,696,149,695],[149,695,157,695],[149,695,143,703],[143,703,140,706],[155,687,149,695],[157,695,155,692,155,687],[139,696,142,699,143,703],[665,788,668,788,670,789,673,791,675,796,676,799,676,804,674,810],[644,793,651,792],[665,787,664,773],[654,785,652,787,651,792,651,795,653,798,655,801,657,802,660,802,662,801,664,798,665,795,666,792,665,788,663,785,662,783,658,782,655,783,654,785],[671,790,672,793,671,798,669,803],[674,793,674,799,671,806],[655,783,641,767,635,755,630,743],[842,955,861,928],[121,99,109,114],[661,580,663,578,663,575,662,573,659,573,658,576,658,577,659,579,661,580],[92,510,104,511,109,510,111,511,114,514,116,514,128,503,134,499,135,499],[87,422,24,474,18,477,-1,476,-6,478,-34,498],[89,415,89,419,87,422],[363,1,396,-25],[104,428,102,438,101,447,98,461],[564,-20,532,4],[535,11,566,-12],[545,597,553,605],[538,591,545,597],[473,560,500,569,509,572,521,579,538,591],[654,357,646,340],[657,365,654,357],[831,1061,785,957],[924,981,917,976],[902,963,896,958],[917,976,909,969],[909,969,907,968],[977,1028,924,981],[47,377,68,396],[68,396,89,415],[35,365,47,377],[83,406,69,394],[69,394,44,371,35,365],[89,415,104,428],[121,401,119,401,116,403,113,406,111,409],[111,409,106,422],[105,426,108,422,112,411,113,408,121,401],[184,245,182,239],[179,234,174,223],[182,239,179,234],[318,155,342,121,351,117,354,113,355,109,357,96],[237,212,250,210],[306,168,316,158],[235,212,237,212],[316,158,318,155],[298,176,306,168],[217,213,235,212],[198,214,217,213],[250,210,261,206,269,201,298,176],[379,531,391,522],[365,540,379,531],[211,506,209,489],[301,508,310,510],[379,531,387,533],[122,437,118,434],[261,501,275,504],[346,520,356,524],[118,434,105,426],[235,496,261,501],[364,527,379,531],[275,504,296,509,299,508],[229,489,208,484],[105,426,83,406],[299,508,296,505,294,505],[209,294,208,293],[211,299,209,294],[226,310,217,305],[205,288,200,278],[265,486,261,497],[217,305,213,314],[840,825,834,817],[157,695,160,695],[673,884,676,883,686,883,689,882,691,879],[673,898,671,895,670,892],[709,882,711,887,714,893],[706,878,705,877,701,877,694,879],[706,882,707,883,709,882,709,880,708,878,706,878,706,880,706,882],[693,880,694,879,694,876,692,875,691,876,690,878,691,880,693,880],[670,891,674,894,677,894,686,893,690,891,693,891],[731,879,725,865],[226,1056,224,1048,190,945,156,848,149,820,146,809,144,792,143,776,143,761,145,735,150,702],[213,515,211,506],[875,912,865,932],[897,929,875,912],[933,961,936,957],[932,955,935,957,936,957],[930,967,933,961],[930,968,930,967],[931,954,933,961],[931,954,932,955],[673,898,700,897,706,898,711,900,743,916],[670,891,674,879,680,869],[-104,51,-1,29,9,26,12,24,15,20,21,11,26,6,32,3,63,-6,87,-15,91,-15],[663,673,670,668,673,664],[684,721,674,729],[724,153,715,160,704,176,702,184],[117,89,95,104],[270,499,229,489],[266,483,265,486],[742,779,746,778,747,780],[741,753,733,759],[717,800,728,812,750,831],[705,787,717,800],[61,728,65,740,67,743,71,745,90,746,95,744],[413,116,410,108],[418,127,413,116],[680,965,669,949],[652,727,656,732],[656,732,705,787],[648,722,652,727],[206,488,209,489],[206,488,206,496,207,511],[473,-44,426,-6,377,31],[892,1023,832,990,821,983,788,957,785,957],[890,627,891,624],[891,624,901,603,914,583],[914,583,846,432,801,326,776,271],[943,647,943,645],[942,125,935,110,921,92,917,90],[869,125,870,120,871,111,872,105,874,101,887,90,892,88,902,86,908,83,917,75,920,65,921,55,918,31,918,29],[589,26,586,21],[586,21,575,-1,572,-11],[598,43,595,38],[595,38,589,26],[687,436,686,432],[686,432,683,425],[683,425,657,365],[695,455,687,436],[696,456,695,455],[178,354,168,362],[690,668,692,669,691,672,690,672,689,671,689,669,690,668],[825,829,834,817],[664,773,656,782],[771,933,774,931],[774,931,761,901],[168,362,121,401],[362,526,364,527],[449,478,478,455],[463,557,473,560],[561,614,590,650],[356,524,362,526],[294,505,270,499],[333,516,346,520],[329,515,331,516],[310,510,321,512],[572,890,580,878,581,877],[529,872,522,879,503,908,499,911],[268,361,267,354,263,343,261,338,253,327,245,320,226,310],[275,456,275,449,275,444,269,422,268,414,271,386,270,379,268,361],[470,607,486,644],[195,485,206,488],[230,531,225,529,221,527],[221,527,218,523,213,515],[207,511,209,519],[191,599,204,582,216,568,254,531],[917,90,928,104,934,113,940,127],[943,129,941,130],[941,122,939,124],[1224,1170,1205,1146,1158,1079,1154,1075,1025,972,1009,958,922,890],[280,583,281,576],[179,234,178,226,178,224,180,220],[410,108,377,31],[590,650,601,664],[590,650,590,650],[601,664,604,667],[604,667,612,677],[612,677,624,692],[624,692,648,722],[177,621,191,599],[885,185,862,131],[863,133,867,130],[869,125,868,126],[907,968,902,963],[917,90,915,90,910,87,908,83],[761,901,737,845,732,837,727,831,725,825],[941,130,944,137],[869,129,869,125],[940,127,941,130],[943,129,942,125],[868,126,866,127],[867,130,869,129],[356,548,365,540],[757,609,755,602],[958,681,948,658],[914,583,924,569,933,560],[943,645,914,583],[948,911,948,909,951,902,954,896,963,886,972,881,992,876,997,873,1003,867,1026,835],[505,431,509,428],[509,428,517,422],[521,419,544,403],[517,422,521,419],[52,760,53,763,53,769,48,780],[52,757,52,760],[887,778,874,760,863,751,858,745,856,740,848,718,844,710],[549,593,595,555],[484,192,494,190],[919,888,885,861],[922,890,919,888],[117,697,96,708],[745,750,796,716],[834,817,802,733,796,716],[761,901,743,916],[743,916,761,925,771,933],[743,916,694,953],[694,953,692,955],[333,791,329,798],[338,825,339,826,339,832,340,834],[270,875,272,878,274,879,277,875,276,870],[280,880,279,876,277,875],[249,898,251,905,252,906],[755,602,722,517,696,456],[174,223,161,199,149,169,128,115,117,89,113,78,111,56,109,47],[109,47,108,44],[106,37,126,30,165,36,170,34,176,26,201,9,221,8],[221,8,224,8],[846,432,865,428,928,416,964,389,1015,347,1029,341,1049,335],[106,422,105,426],[894,65,894,62,892,58,890,57,888,59,889,62,891,66,893,66,894,65],[1014,806,958,681],[670,892,670,891],[665,899,667,899],[670,892,667,899],[941,928,948,911],[426,546,463,557]];
  var PH = [0, 4200, 7800, 10200, 13600, 17400], END = 17800;   /* phase starts (ms) */
  var SC = [
    ['01 · Observations', 'A universe of location data', 'Hundreds of billions of points of light: every phone, vehicle and logger leaves a trace.'],
    ['02 · Gathering', 'Points gather into movement', 'Observations from the same trips drift together over a street network.'],
    ['03 · Priority', 'Not every point matters equally', 'Each observation carries a different weight. PM-Tree keeps the ones that shape the trip.'],
    ['04 · Flow', 'Movements converge into mobility flows', 'Matched to the roads, individual movements merge into flows: busy corridors crawl in red, free-flowing streets run green.'],
    ['05', 'The NovaMatch Universe', '']];
  var kick = document.getElementById('ix-kick'), title = document.getElementById('ix-title'), sub = document.getElementById('ix-sub'), box = document.getElementById('ix-text'),
      dots = [].slice.call(document.querySelectorAll('#ix-dots i')), bar = document.getElementById('ix-bar');
  if (dots.length > 5) dots.slice(5).forEach(function (d) { d.remove(); }); dots = dots.slice(0, 5);
  function E(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var replaying = false;
  window.rxReplay = function () {
    if (!done || EMB) return; done = false; replaying = true; window.rxIntroDone = false; if (window.rxTreeReset) window.rxTreeReset();
    t0 = 0; last = 0; scene = -1; sec.style.display = ''; sec.classList.remove('done'); document.body.classList.add('ix-lock', 'nav-hide');
    if (tctx) tctx.clearRect(0, 0, W, H); P.forEach(function (q) { q.px = null; q.py = null; }); requestAnimationFrame(frame);
  };
  ['mousemove', 'mousedown', 'wheel', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (replaying && !done) finish(); }, { passive: true }); });
  function finish() { if (done) return; done = true; replaying = false; window.rxIntroDone = true; sec.classList.add('done'); document.body.classList.remove('ix-lock'); setTimeout(function () { sec.style.display = 'none'; }, 950); }
  document.getElementById('ix-skip').addEventListener('click', function (e) { e.preventDefault(); finish(); });
  function mk() { var c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, x]; }
  function build() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* deep-space dust, pre-rendered once */
    var d = mk(); dust = d[0]; var dx = d[1];
    /* faint nebulae spread across the whole sky */
    var NEB = [['46,120,220', .5], ['120,80,200', .35], ['30,170,190', .3], ['46,120,220', .4], ['200,120,90', .18], ['90,110,230', .3]];
    NEB.forEach(function (n) { var x = Math.random() * W, y = Math.random() * H, r = Math.max(W, H) * (.25 + Math.random() * .3), g = dx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + n[0] + ',' + (n[1] * .22) + ')'); g.addColorStop(.5, 'rgba(' + n[0] + ',' + (n[1] * .07) + ')'); g.addColorStop(1, 'rgba(' + n[0] + ',0)'); dx.fillStyle = g; dx.fillRect(0, 0, W, H); });
    /* bright stars: moving sprites that converge on the centre */
    BR = []; for (var bi = 0; bi < Math.round(W * H / 7000); bi++) BR.push({ x: Math.random() * W, y: Math.random() * H, s: .6 + Math.random() * 1.4, tw: Math.random() * 6.28, sp: .6 + Math.random() * .8 });
    var sc = document.createElement('canvas'); sc.width = sc.height = 64; var sx2 = sc.getContext('2d'), sg = sx2.createRadialGradient(32, 32, 0, 32, 32, 32);
    sg.addColorStop(0, 'rgba(240,248,255,1)'); sg.addColorStop(.12, 'rgba(220,238,255,.6)'); sg.addColorStop(1, 'rgba(200,230,255,0)'); sx2.fillStyle = sg; sx2.fillRect(0, 0, 64, 64);
    sx2.strokeStyle = 'rgba(220,240,255,.35)'; sx2.lineWidth = 1; sx2.beginPath(); sx2.moveTo(4, 32); sx2.lineTo(60, 32); sx2.moveTo(32, 4); sx2.lineTo(32, 60); sx2.stroke(); SPR = sc;
    for (var i = 0; i < Math.round(W * H / 70); i++) { var a = Math.random(); dx.fillStyle = 'rgba(' + (a < .15 ? '255,220,180' : '170,210,255') + ',' + (Math.random() * .5).toFixed(2) + ')'; dx.fillRect(Math.random() * W, Math.random() * H, Math.random() < .97 ? .7 : 1.4, Math.random() < .97 ? .7 : 1.4); }
    var tr = mk(); trail = tr[0]; tctx = tr[1];
    /* dense galaxy disc: ~400k micro-points accumulated into one texture, rotated each frame */
    var GR = Math.hypot(W, H) * .62, GS = Math.min(2048, Math.ceil(GR * 2)), gsc = GS / (GR * 2); GAL = document.createElement('canvas'); GAL.width = GAL.height = GS; GALR = GR;
    var gx2 = GAL.getContext('2d'), img = gx2.createImageData(GS, GS), D = img.data, NG = Math.round(Math.min(420000, GS * GS / 9));
    for (var gi = 0; gi < NG; gi++) { var arm = gi % 3, rr = GR * Math.pow(Math.random(), .7), th = arm * 2.094 + rr / GR * 4.2 + (Math.random() - .5) * (.45 + 1.1 * (1 - rr / GR)) + (Math.random() < .25 ? (Math.random() - .5) * 3 : 0);
      var px = Math.round(GS / 2 + Math.cos(th) * rr * gsc), py = Math.round(GS / 2 + Math.sin(th) * rr * gsc); if (px < 0 || py < 0 || px >= GS || py >= GS) continue;
      var o = (py * GS + px) * 4, warm = rr < GR * .14 || Math.random() < .1, b = 26 + Math.random() * 60;
      D[o] = Math.min(255, D[o] + (warm ? b * 1.2 : b * .65)); D[o + 1] = Math.min(255, D[o + 1] + (warm ? b : b * .85)); D[o + 2] = Math.min(255, D[o + 2] + (warm ? b * .75 : b * 1.25)); D[o + 3] = Math.min(255, D[o + 3] + b * 1.4); }
    gx2.putImageData(img, 0, 0);
    /* a second, finer haze over the whole sky */
    var hz = mk(); HAZE = hz[0]; var hx2 = hz[1], him = hx2.createImageData(HAZE.width, HAZE.height), HD = him.data, NH = Math.round(Math.min(300000, HAZE.width * HAZE.height / 10));
    for (gi = 0; gi < NH; gi++) { var hp = (Math.floor(Math.random() * HAZE.height) * HAZE.width + Math.floor(Math.random() * HAZE.width)) * 4, hb = 20 + Math.random() * 70; HD[hp] = hb * .7; HD[hp + 1] = hb * .85; HD[hp + 2] = hb * 1.1; HD[hp + 3] = hb * 1.6; }
    hx2.putImageData(him, 0, 0);
    /* streets around Villanova (OpenStreetMap geometry, normalised to 0-1000), centred on screen */
    var aspect = 1.351, nw = Math.max(W * 1.02, H * .95 * aspect), nh = nw / aspect;   /* fill the screen (edges may bleed off) */
    var ox = W / 2 - nw / 2, oy = H * .5 - nh / 2;
    var roads = CCR.map(function (a) { var o = []; for (var i = 0; i < a.length; i += 2) o.push([ox + a[i] / 1000 * nw, oy + a[i + 1] / 1000 * nh]); return o; });
    net = roads;
    var key = function (q) { return Math.round(q[0] / 3) + ',' + Math.round(q[1] / 3); }, adj = {};
    roads.forEach(function (r, i) { [0, r.length - 1].forEach(function (e) { var kk = key(r[e]); (adj[kk] = adj[kk] || []).push([i, e === 0]); }); });
    var rcg = roads.map(function () { return Math.random() < .28 ? .7 + Math.random() * .3 : Math.random() * .55; });
    T = [];
    for (var k = 0, tries = 0; k < 70 && tries < 2000; tries++) {
      var ri = Math.floor(Math.random() * roads.length), fwd = Math.random() < .5, pts = (fwd ? roads[ri] : roads[ri].slice().reverse()).slice(), cg = [], target = nw * (.35 + Math.random() * .6), len = 0;
      for (i = 1; i < pts.length; i++) cg.push(rcg[ri]);
      for (var g = 0; g < 60; g++) {
        len = 0; for (i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (len >= target) break;
        var nb = (adj[key(pts[pts.length - 1])] || []).filter(function (e) { return e[0] !== ri; }); if (!nb.length) break;
        var pick = nb[Math.floor(Math.random() * nb.length)]; ri = pick[0]; var seg = pick[1] ? roads[ri] : roads[ri].slice().reverse();
        for (i = 1; i < seg.length; i++) { pts.push(seg[i]); cg.push(rcg[ri]); }
      }
      if (len < nw * .2) continue;
      var L = [0]; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      var vol = cg.reduce(function (a2, b2) { return a2 + b2; }, 0) / cg.length;
      T.push({ p: pts, L: L, cg: cg, vol: .4 + vol }); k++;
    }
    if (T.length < 20) roads.filter(function (r) { return r.length > 1; }).slice(0, 80).forEach(function (r, i) { var L = [0]; for (var q = 1; q < r.length; q++) L.push(L[q - 1] + Math.hypot(r[q][0] - r[q - 1][0], r[q][1] - r[q - 1][1])); if (L[L.length - 1] > 20) T.push({ p: r, L: L, cg: r.slice(1).map(function () { return rcg[i]; }), vol: .5 }); });
    COS = []; for (var ci = 0; ci < Math.round(Math.min(9000, W * H / 150)); ci++) COS.push({ x: (Math.random() - .5) * 2, y: (Math.random() - .5) * 2, z: Math.random(), c: Math.random() < .14 ? '255,220,180' : Math.random() < .2 ? '190,170,255' : '170,210,255', tw: Math.random() * 6.28 });
    var N = Math.round(Math.min(9000, W * H / 120)), R = Math.hypot(W, H) * .62; P = [];
    for (k = 0; k < N; k++) {
      var arm = k % 3, rad = R * Math.pow(Math.random(), .75), th = arm * 2.094 + rad / R * 4.2 + (Math.random() - .5) * (0.5 + 0.9 * (1 - rad / R));
      var core = rad < R * .12;
      P.push({ rad: rad, th: th, z: Math.random(), j: pickT(), u: Math.random(), w: Math.pow(Math.random(), 1.6), nx: (Math.random() - .5) * 46, ny: (Math.random() - .5) * 46,
        sp: .00004 + Math.random() * .00006, warm: core || Math.random() < .12, px: null, py: null, fall: .6 + Math.random() * .8 });
    }
  }
  function pickT() { var tot = 0; T.forEach(function (t) { tot += t.vol; }); var r = Math.random() * tot; for (var i = 0; i < T.length; i++) { r -= T[i].vol; if (r <= 0) return i; } return T.length - 1; }
  function cgCol(c) { return c > .68 ? '255,95,80' : c > .45 ? '255,185,80' : '110,225,170'; }
  function at(t, u) { u = u - Math.floor(u); var d = u * t.L[t.L.length - 1], i = 1; while (i < t.L.length - 1 && t.L[i] < d) i++; var f = (d - t.L[i - 1]) / ((t.L[i] - t.L[i - 1]) || 1); return [t.p[i - 1][0] + (t.p[i][0] - t.p[i - 1][0]) * f, t.p[i - 1][1] + (t.p[i][1] - t.p[i - 1][1]) * f, i - 1]; }
  function frame(now) {
    if (done && sec.style.display === 'none') return; requestAnimationFrame(frame);
    if (!t0) t0 = now; var el = now - t0, dt = last ? Math.min(50, now - last) : 16; last = now;
    if (EMB) {   /* embedded: loop galaxy -> network -> priority -> flow, cross-fading at the seam */
      var LOOP = PH[4] + 1500; cv.style.opacity = el > LOOP - 800 ? '0' : '1';
      if (el > LOOP) { t0 = now; el = 0; tctx.clearRect(0, 0, W, H); P.forEach(function (q) { q.px = null; q.u = Math.random(); }); }
    } else if (el > END) finish(); bar.style.width = Math.min(100, el / END * 100) + '%';
    var cs = 0; for (var q = 0; q < 5; q++) if (el >= PH[q]) cs = q;
    if (cs !== scene) { scene = cs; box.classList.add('swap'); setTimeout(function () { kick.textContent = SC[scene][0]; title.textContent = SC[scene][1]; sub.textContent = SC[scene][2]; box.classList.remove('swap'); }, 250); dots.forEach(function (d, k) { d.classList.toggle('on', k === scene); }); }
    var gather = E((el - PH[1]) / 3200), size = E((el - PH[2]) / 1600), snap = E((el - PH[3]) / 1800), flow = el > PH[3], fall = E((el - PH[4]) / 3200), TPa = window.rxTreeP, rot = el * .000045 + .3;
    ctx.clearRect(0, 0, W, H);
    /* camera: slow zoom into the galaxy, then everything streams downward */
    ctx.globalAlpha = (1 - .6 * gather) * (1 - .5 * fall); ctx.drawImage(dust, 0, 0, W, H); ctx.globalAlpha = 1;
    var netA = .16 * gather * (1 - fall);
    if (netA > .01) { ctx.strokeStyle = 'rgba(127,211,255,' + netA.toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); net.forEach(function (l) { l.forEach(function (q, i) { i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); }); ctx.stroke(); }
    var heat = snap * (1 - fall);
    if (heat > .02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; T.forEach(function (t) { for (var k2 = 0; k2 < t.p.length - 1; k2++) { var c = t.cg[k2];
      ctx.strokeStyle = 'rgba(' + cgCol(c) + ',' + (heat * (.05 + .1 * c)).toFixed(3) + ')'; ctx.lineWidth = 3 + 7 * c; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(t.p[k2][0], t.p[k2][1]); ctx.lineTo(t.p[k2 + 1][0], t.p[k2 + 1][1]); ctx.stroke(); } }); ctx.restore(); }
    /* trails for the flowing phases */
    var useTrail = el > PH[3] - 300;
    if (useTrail) { tctx.save(); tctx.globalCompositeOperation = 'destination-out'; tctx.fillStyle = 'rgba(0,0,0,' + (fall > 0 ? .1 + .25 * fall : .14) + ')'; tctx.fillRect(0, 0, W, H); tctx.restore(); }
    var cx = W / 2, cy = H / 2, zoom = 1 + .25 * E(el / PH[1]);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    /* the whole sky: stars stream slowly toward the viewer and swirl around the centre */
    var cosA = 1 - .85 * gather, crot = el * .00002;
    ctx.globalAlpha = .9 * cosA; ctx.drawImage(HAZE, 0, 0, W, H);
    ctx.save(); ctx.globalAlpha = Math.max(0, 1 - 1.15 * gather); ctx.translate(cx, cy); ctx.scale(zoom * (1 + .6 * gather), zoom * .5 * (1 + .6 * gather)); ctx.rotate(rot * .9); ctx.drawImage(GAL, -GALR, -GALR, GALR * 2, GALR * 2); ctx.restore(); ctx.globalAlpha = 1;
    var inward = .22 * E(el / PH[1]) + .78 * gather;
    for (var bi = 0; bi < BR.length; bi++) { var b0 = BR[bi], ki = Math.min(1, inward * b0.sp), bx = b0.x + (cx - b0.x) * ki, by = b0.y + (cy - b0.y) * ki, ba = (.55 + .45 * Math.sin(el * .002 + b0.tw)) * (1 - ki * .9), bs = b0.s * 12 * (1 - .6 * ki);
      if (ba < .03) continue; ctx.globalAlpha = ba; ctx.drawImage(SPR, bx - bs / 2, by - bs / 2, bs, bs); }
    ctx.globalAlpha = 1;
    if (cosA > .02) for (var ci = 0; ci < COS.length; ci++) { var c0 = COS[ci]; c0.z += dt * .00004 * (1 + 3 * gather); if (c0.z >= 1) { c0.z = .02; c0.x = (Math.random() - .5) * 2; c0.y = (Math.random() - .5) * 2; }
      var pz = 1 / (c0.z * 1.6 + .15), xx = c0.x * Math.cos(crot) - c0.y * Math.sin(crot), yy = c0.x * Math.sin(crot) + c0.y * Math.cos(crot), sx = cx + xx * W * .5 * pz * .55, sy = cy + yy * H * .5 * pz * .55;
      if (sx < -4 || sx > W + 4 || sy < -4 || sy > H + 4) continue;
      var sa = Math.min(1, c0.z * 8) * Math.min(1, (1 - c0.z) * 3) * (.6 + .4 * Math.sin(el * .003 + c0.tw)) * cosA, ss = .5 + 1.6 * (1 - c0.z);
      ctx.fillStyle = 'rgba(' + c0.c + ',' + sa.toFixed(3) + ')'; ctx.fillRect(sx - ss / 2, sy - ss / 2, ss, ss); }
    for (var k = 0; k < P.length; k++) {
      var p = P[k], th = p.th + rot * (1.4 - p.rad / (Math.hypot(W, H) * .62)), gx = cx + Math.cos(th) * p.rad * zoom, gy = cy + Math.sin(th) * p.rad * .5 * zoom;
      var rp = at(T[p.j], p.u), cgv = T[p.j].cg[rp[2]] || 0;
      if (flow) p.u += p.sp * dt * (1 + 2 * fall) * (snap > .5 ? (.18 + 1.9 * Math.pow(1 - cgv, 1.5)) : 1);
      rp = at(T[p.j], p.u); cgv = T[p.j].cg[rp[2]] || 0; var noise = 1 - snap, x = rp[0] + p.nx * noise, y = rp[1] + p.ny * noise;
      x = gx + (x - gx) * gather; y = gy + (y - gy) * gather;
      var keep = p.w > .55, al = (.35 + .5 * p.z) * (1 - gather) + gather * (size > 0 ? (keep ? .85 : .7) : .75) * (1 - .35 * snap);
      var big = keep ? (1.8 + 4.2 * Math.pow((p.w - .55) / .45, 1.3)) * (.75 + .5 * p.z) : 1.1 + .5 * p.w, r = (p.warm ? 1.3 : .9) * (1 - gather) + gather * (1.1 + size * (big - 1.1) * (1 - snap));
      var col = p.warm && gather < .5 ? '255,214,160' : snap > .5 ? cgCol(cgv) : keep && size > .4 ? '255,205,120' : '150,210,255';
      if (fall > 0 && TPa && window.rxTreePos) {   /* each point flies to its own place on the light-point tree */
        var tq = TPa[k % TPa.length], tp = window.rxTreePos(tq), ff = E(fall * (1.15 - .3 * p.z)), sw = Math.sin(ff * Math.PI) * 60 * (p.z - .5);
        x = x + (tp[0] - x) * ff + sw; y = y + (tp[1] - y) * ff;
        al = al * (1 - ff) + ff * (.14 + .8 * tp[2]) * (k < TPa.length ? 1 : 1 - ff);
        r = r * (1 - ff) + ff * (.7 + 1.5 * tp[2]) * Math.min(1.6, tp[3]); if (ff > .5) col = window.rxTreeCol(tq.u, tq.t);
      }
      if (useTrail && p.px != null && Math.abs(x - p.px) + Math.abs(y - p.py) < 60 && snap > .3) { tctx.strokeStyle = 'rgba(' + cgCol(cgv) + ',' + (.45 * al).toFixed(3) + ')'; tctx.lineWidth = .8 + 1.2 * cgv; tctx.beginPath(); tctx.moveTo(p.px, p.py); tctx.lineTo(x, y); tctx.stroke(); }
      p.px = x; p.py = y;
      if (y < -10 || y > H + 10) continue;
      ctx.fillStyle = 'rgba(' + col + ',' + Math.min(1, al).toFixed(3) + ')';
      if (r < 1.6) ctx.fillRect(x - r / 2, y - r / 2, r, r); else { ctx.beginPath(); ctx.arc(x, y, r / 2 + .4, 0, 6.283); ctx.fill(); }
      if (size > .05 && p.w > .78 && snap < 1) {   /* the important points breathe and glow */
        var br = .5 + .5 * Math.sin(el * .0035 + p.z * 12), ga = size * (1 - snap) * (.04 + .08 * br);
        ctx.fillStyle = 'rgba(255,200,110,' + ga.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r * (1.1 + .5 * br), 0, 6.283); ctx.fill(); }
    }
    if (useTrail) { ctx.globalAlpha = .9; ctx.drawImage(trail, 0, 0, W, H); ctx.globalAlpha = 1; }
    /* galaxy core glow, then the trunk of light the flows pour into */
    var coreA = .55 * (1 - gather); if (coreA > .01) { var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 220 * zoom); g.addColorStop(0, 'rgba(255,230,190,' + coreA + ')'); g.addColorStop(1, 'rgba(255,230,190,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 260 * zoom, cy - 260 * zoom, 520 * zoom, 520 * zoom); }
    ctx.restore();
  }
  build(); var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 200); });
  requestAnimationFrame(frame);
})();
</script>
<script>
(function () {
  var b = document.body, intro = document.getElementById('ix'), over = false;
  var peek = document.createElement('div'); peek.className = 'nav-peek'; b.appendChild(peek);
  function introDone() { return !intro || window.rxIntroDone || getComputedStyle(intro).display === 'none'; }
  function hide() { if (!over) b.classList.add('nav-hide'); }
  setTimeout(hide, 900);   /* the bar slides away as the intro starts */
  document.addEventListener('mousemove', function (e) {
    var m = document.querySelector('.masthead'), h = m ? m.offsetHeight : 56;
    over = e.clientY <= (b.classList.contains('nav-hide') ? 12 : h + 8);
    if (over && introDone()) b.classList.remove('nav-hide'); else hide();
  }, { passive: true });
})();
</script>



