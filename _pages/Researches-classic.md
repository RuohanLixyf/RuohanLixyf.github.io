---
layout: single
title: null
show_title: false
permalink: /Researches/classic/
sitemap: false
author_profile: false
header: false
page_class: page--full-research
---

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap">
<style>
  #main { width: 100%; max-width: none; margin: 0; padding: 0; }
  #main > .sidebar { display: none; }
  #main > article.page--full-research { float: none; width: 100%; max-width: none; margin: 0; padding-right: 0; }
  #main > article.page--full-research .page__inner-wrap { width: 100%; max-width: none; margin: 0; padding: 0; }

  .rs { --ink:#0b1f44; --muted:#5b6b82; --line:rgba(11,31,68,.09); --navy:#073b7a; --sky:#2ea9e8; --a:#2ea9e8; --b:#e0a43a;
    max-width: 1180px; margin: 0 auto; padding: 1.6rem clamp(1rem,4vw,2.5rem) 3rem; color: var(--ink); font-size: 14px; line-height: 1.5; }
  .rs .serif { font-family: "Source Serif 4", "Source Serif Pro", Georgia, serif; }
  .page__content .rs h1, .page__content .rs h2, .page__content .rs h3 { margin: 0; padding: 0; border: 0; color: var(--ink); }
  .page__content .rs p { margin: 0; }
  .page__content .rs a { text-decoration: none; }

  .page__content a.rs-switch { float: right; margin: -.4rem 0 .4rem; padding: .32rem .8rem; border-radius: 999px; font-size: 12px; font-weight: 700; color: #fff; background: #073b7a; text-decoration: none; }
  .page__content a.rs-switch:hover { background: #2ea9e8; }
  /* header */
  .rs-top { display: grid; grid-template-columns: minmax(0,1.1fr) minmax(0,1fr); gap: 2rem; align-items: end; padding-bottom: 1.1rem; border-bottom: 1px solid var(--line); }
  .rs-kicker { font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--sky); }
  .page__content .rs-top h1 { margin-top: .35rem; font-size: clamp(1.5rem,2.6vw,2rem); line-height: 1.2; font-weight: 700; }
  .page__content .rs-top p { font-size: 13.5px; color: var(--muted); }

  /* system map */
  .rs-system { position: relative; margin-top: 1.4rem; padding: 1.4rem; border-radius: 18px; color: #dbe9f7;
    background: radial-gradient(120% 140% at 0% 0%, #0c4a92 0%, #062a57 55%, #041d3d 100%); overflow: hidden; }
  .rs-system::before { content: ""; position: absolute; inset: 0; opacity: .5; pointer-events: none;
    background-image: radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px); background-size: 18px 18px; }
  .rs-sys-grid { position: relative; display: grid; grid-template-columns: 1.05fr 1.3fr; gap: 1.4rem; align-items: stretch; }
  .rs-core { display: flex; flex-direction: column; gap: .8rem; }
  .rs-brand { display: flex; align-items: center; gap: .7rem; }
  .rs-brand svg { width: 38px; height: 52px; --nm-pin:#fff; --nm-route:#2ea9e8; --nm-dash:#9fdcfb; }
  .rs-brand b { font-size: 24px; font-weight: 800; color: #fff; letter-spacing: -.01em; } .rs-brand b i { font-style: normal; color: var(--sky); }
  .rs-brand small { display: block; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: #8fc3ea; }
  .page__content .rs-core p { font-size: 13px; color: #b9d2ea; }
  .rs-mods { display: grid; grid-template-columns: repeat(3,1fr); gap: .45rem; }
  .page__content .rs-mods a { display: block; padding: .5rem .6rem; border: 1px solid rgba(255,255,255,.14); border-radius: 10px; background: rgba(255,255,255,.05); color: #fff; transition: .2s; }
  .page__content .rs-mods a:hover { background: rgba(46,169,232,.18); border-color: rgba(46,169,232,.6); }
  .rs-mods b { display: block; font-size: 12.5px; } .rs-mods span { display: block; font-size: 11px; color: #9fc3e2; }
  .rs-data { display: flex; gap: .7rem; align-items: center; padding: .6rem .7rem; border-radius: 10px; background: rgba(255,255,255,.06); border: 1px dashed rgba(255,255,255,.18); }
  .rs-data img { width: 64px; height: 44px; object-fit: cover; border-radius: 6px; background: #fff; }
  .rs-data b { color: #fff; font-size: 12.5px; } .page__content .rs-data p { font-size: 11.5px; color: #9fc3e2; }
  .page__content .rs-data a { color: #9fdcfb; font-weight: 600; }
  .rs-btns { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: auto; }
  .page__content .rs-btns a { padding: .38rem .8rem; border-radius: 999px; font-size: 12px; font-weight: 700; color: #fff; border: 1px solid rgba(255,255,255,.25); }
  .page__content .rs-btns a.pri { background: var(--sky); border-color: var(--sky); color: #04234a; }

  /* tree: core -> two branches */
  .rs-tree { position: relative; display: grid; grid-template-rows: auto auto; align-content: center; gap: 1rem; padding-left: 1.6rem; }
  .rs-tree::before { content: ""; position: absolute; left: 0; top: 14%; bottom: 14%; width: 2px; background: linear-gradient(var(--a), var(--b)); border-radius: 2px; }
  .rs-br { position: relative; padding: .75rem .85rem; border-radius: 12px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); }
  .rs-br::before { content: ""; position: absolute; left: -1.6rem; top: 50%; width: 1.6rem; height: 2px; background: var(--c); }
  .rs-br::after { content: ""; position: absolute; left: -5px; top: calc(50% - 4px); width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 4px rgba(255,255,255,.08); }
  .rs-br.a { --c: var(--a); } .rs-br.b { --c: var(--b); }
  .rs-br h3 { display: flex; align-items: baseline; gap: .5rem; font-size: 13.5px; }
  .page__content .rs-br h3 { color: #fff; }
  .rs-br h3 small { font-size: 10px; font-weight: 800; letter-spacing: .12em; color: var(--c); }
  .page__content .rs-br p { font-size: 11.5px; color: #9fc3e2; margin: .15rem 0 .5rem; }
  .rs-chips { display: flex; flex-wrap: wrap; gap: .35rem; }
  .page__content .rs-chips a { padding: .22rem .6rem; border-radius: 999px; font-size: 11.5px; font-weight: 600; color: #fff; background: rgba(255,255,255,.08); border: 1px solid color-mix(in srgb, var(--c) 55%, transparent); }
  .page__content .rs-chips a:hover { background: color-mix(in srgb, var(--c) 30%, transparent); }

  /* sections */
  .rs-sec { margin-top: 2rem; }
  .rs-h { display: flex; align-items: baseline; gap: .6rem; padding-bottom: .5rem; margin-bottom: .2rem; border-bottom: 1px solid var(--line); }
  .rs-h i { width: 9px; height: 9px; border-radius: 50%; background: var(--c, var(--navy)); flex-shrink: 0; transform: translateY(-1px); }
  .page__content .rs-h h2 { font-size: 17px; font-weight: 700; }
  .rs-h span { font-size: 12.5px; color: var(--muted); }
  .page__content .rs-h a { margin-left: auto; font-size: 12px; font-weight: 700; color: var(--navy); white-space: nowrap; }
  .rs-sec.a { --c: var(--a); } .rs-sec.b { --c: var(--b); }

  /* compact study rows */
  .rs-row { display: grid; grid-template-columns: 132px minmax(0,1fr) auto; gap: 1rem; align-items: center; padding: .8rem 0; border-bottom: 1px solid var(--line); }
  .rs-thumb { display: block; height: 84px; border-radius: 8px; overflow: hidden; background: #f4f7fb; border: 1px solid var(--line); }
  .rs-thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform .3s; }
  .rs-row:hover .rs-thumb img { transform: scale(1.04); }
  .rs-row h3 { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; font-size: 15px; font-weight: 700; }
  .page__content .rs-row p { font-size: 13px; color: var(--muted); margin-top: .1rem; }
  .page__content .rs-row p.key { font-size: 12px; color: var(--ink); margin-top: .25rem; }
  .rs-row p.key b { color: var(--c, var(--navy)); }
  .rs-side { display: flex; flex-direction: column; align-items: flex-end; gap: .3rem; text-align: right; }
  .rs-venue { font-size: 12px; font-weight: 600; color: var(--ink); white-space: nowrap; }
  .rs-links { display: flex; gap: .7rem; }
  .page__content .rs-links a { font-size: 12px; font-weight: 700; color: var(--navy); }
  .page__content .rs-links a:hover { color: var(--sky); }
  .rs-tag { font-family: -apple-system, "Segoe UI", Roboto, sans-serif; padding: .06rem .45rem; border-radius: 5px; font-size: 9.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; background: rgba(7,59,122,.08); color: var(--navy); }
  .rs-tag.pub { background: rgba(35,164,96,.12); color: #137044; } .rs-tag.rev { background: rgba(226,102,27,.12); color: #b5520f; }

  /* projects */
  .rs-proj { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: .7rem; margin-top: .8rem; }
  .rs-pc { display: flex; flex-direction: column; gap: .35rem; padding: .8rem .9rem; border: 1px solid var(--line); border-radius: 12px; background: #fff; }
  .rs-pc-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; height: 30px; }
  .rs-pc-top img { height: 26px; max-width: 60%; object-fit: contain; }
  .rs-pc-top .ico { font-size: 13px; font-weight: 800; color: var(--navy); }
  .rs-per { font-size: 10.5px; color: var(--muted); white-space: nowrap; padding: .08rem .5rem; border-radius: 999px; background: rgba(11,31,68,.05); }
  .rs-per.on { color: #137044; background: rgba(35,164,96,.12); font-weight: 700; }
  .rs-pc h3 { font-size: 13.5px; line-height: 1.3; font-weight: 700; }
  .page__content .rs-pc p { font-size: 12px; color: var(--muted); }
  .page__content .rs-pc p.out { margin-top: auto; padding-top: .3rem; font-size: 11.5px; color: var(--ink); }
  .page__content .rs-pc p.out a { color: var(--navy); font-weight: 700; }

  @media (max-width: 900px) {
    .rs-top, .rs-sys-grid { grid-template-columns: 1fr; gap: 1rem; }
    .rs-proj { grid-template-columns: repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 620px) {
    .rs-mods { grid-template-columns: 1fr; }
    .rs-row { grid-template-columns: 96px minmax(0,1fr); }
    .rs-thumb { height: 66px; }
    .rs-side { grid-column: 2; flex-direction: row; align-items: center; justify-content: flex-start; flex-wrap: wrap; text-align: left; }
    .rs-proj { grid-template-columns: 1fr; }
  }
</style>

<div class="rs">
  <a class="rs-switch" href="/Researches/" title="Switch to the interactive view">&#8644; Interactive view</a>
  <header class="rs-top">
    <div>
      <div class="rs-kicker">Research</div>
      <h1 class="serif">Recovering how people actually move, and what it means for planning.</h1>
    </div>
    <p>My work starts from one research system, <b>NovaMatch</b>, which turns sparse, noisy location data into road-level travel. Two branches grow from it: <b>methods</b> that recover, represent and translate trajectories, and <b>empirical studies</b> that use them to test planning models and transit equity.</p>
  </header>

  <section class="rs-system" aria-label="Research system">
    <div class="rs-sys-grid">
      <div class="rs-core">
        <div class="rs-brand">{% include novamatch-logo.html %}<div><b>Nova<i>Match</i></b><small>Research system · the root of my work</small></div></div>
        <p>From raw location points to the roads people actually travel, ready for planning models.</p>
        <div class="rs-mods">
          <a href="/novamatch/map-matching/"><b>Recover</b><span>Map matching</span></a>
          <a href="/novamatch/trajectory-representation/"><b>Represent</b><span>PM-Tree</span></a>
          <a href="/novamatch/network-translation/"><b>Translate</b><span>To planning networks</span></a>
        </div>
        <div class="rs-data">
          <img src="/images/CompleteTrip.png" alt="">
          <div><b>Complete Trip dataset</b><p>28.7M+ multimodal trips · 282K devices · Salt Lake region · <a href="https://ruohanlixyf.github.io/Complete-Trip-Data-Explorer/index.html" target="_blank" rel="noopener noreferrer">Explorer</a> · <a href="https://arxiv.org/abs/2607.15436" target="_blank" rel="noopener noreferrer">arXiv</a></p></div>
        </div>
        <div class="rs-btns"><a class="pri" href="/novamatch/">Explore NovaMatch &rarr;</a><a href="/novamatch/map-matching/#demo">Live demo</a></div>
      </div>
      <div class="rs-tree">
        <div class="rs-br a">
          <h3><small>BRANCH A</small>Methods &amp; Algorithms</h3>
          <p>Recover, represent and translate mobility data.</p>
          <div class="rs-chips"><a href="#sup-hmm">Sup-HMM</a><a href="#pm-tree">PM-Tree</a><a href="#translation">Selective Translation</a></div>
        </div>
        <div class="rs-br b">
          <h3><small>BRANCH B</small>Empirical &amp; Planning Analysis</h3>
          <p>What the recovered travel reveals for planning and policy.</p>
          <div class="rs-chips"><a href="#connectors">Zone Connector Usage</a><a href="#transit-mirage">Transit Mirage</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="rs-sec a">
    <div class="rs-h"><i></i><h2 class="serif">Methods &amp; Algorithms</h2><span>Branch A</span><a href="/publications/">All publications &rarr;</a></div>
    <article class="rs-row" id="sup-hmm">
      <a class="rs-thumb" href="https://doi.org/10.1109/TITS.2026.3740031" target="_blank" rel="noopener noreferrer"><img src="/images/suphmm/framework.png" alt="Sup-HMM framework"></a>
      <div><h3 class="serif">Sup-HMM <span class="rs-tag pub">Published</span></h3><p>Bayesian-optimized hidden Markov map matching for sparse, noisy location-based service data.</p><p class="key">Powers the <b>Recover</b> module of NovaMatch.</p></div>
      <div class="rs-side"><span class="rs-venue">IEEE T-ITS · 2026</span><div class="rs-links"><a href="https://doi.org/10.1109/TITS.2026.3740031" target="_blank" rel="noopener noreferrer">Paper &#8599;</a><a href="/novamatch/map-matching/#demo">Demo</a></div></div>
    </article>
    <article class="rs-row" id="pm-tree">
      <a class="rs-thumb" href="/pm-tree/"><img src="/images/pmtree/pmtree_build_animation.gif" alt="PM-Tree construction"></a>
      <div><h3 class="serif">PM-Tree <span class="rs-tag">Under review</span></h3><p>Priority-guided hierarchical trajectory representation: use only the points each task needs.</p><p class="key">About <b>3% of points</b> recover over <b>96%</b> of trajectory structure.</p></div>
      <div class="rs-side"><span class="rs-venue">IEEE T-ITS · under review</span><div class="rs-links"><a href="/publications/">Paper</a><a href="/pm-tree/">Story &#8599;</a></div></div>
    </article>
    <article class="rs-row" id="translation">
      <a class="rs-thumb" href="/novamatch/network-translation/"><img src="/images/HSMM-T.png" alt="Selective trajectory translation"></a>
      <div><h3 class="serif">Selective Trajectory Translation <span class="rs-tag">Under review</span></h3><p>Translates observed trajectories onto planning networks without inventing travel on links the data does not support.</p><p class="key">Powers the <b>Translate</b> module of NovaMatch.</p></div>
      <div class="rs-side"><span class="rs-venue">TR Part C · under review</span><div class="rs-links"><a href="/publications/">Paper</a><a href="/novamatch/network-translation/">Module</a></div></div>
    </article>
  </section>

  <section class="rs-sec b">
    <div class="rs-h"><i></i><h2 class="serif">Empirical &amp; Planning Analysis</h2><span>Branch B</span></div>
    <article class="rs-row" id="connectors">
      <a class="rs-thumb" href="/connector-usage/"><img src="/images/connector/mismatch.jpg" alt="Connector mismatch map"></a>
      <div><h3 class="serif">Zone Connector Usage <span class="rs-tag">Under review</span></h3><p>Do observed trips follow zone connector assumptions? Evidence from 778,551 connected-vehicle trips in a VDOT regional model.</p><p class="key">Only <b>17.1%</b> of access points match a connector; observed entry/exit lifts route similarity <b>0.20 → 0.96</b>.</p></div>
      <div class="rs-side"><span class="rs-venue">Transportmetrica A · under review</span><div class="rs-links"><a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7541649" target="_blank" rel="noopener noreferrer">Preprint &#8599;</a><a href="/connector-usage/">Story &#8599;</a></div></div>
    </article>
    <article class="rs-row" id="transit-mirage">
      <a class="rs-thumb" href="/transitdesert/"><img src="/images/Transit_Desert/TD_Picture8.png" alt="Transit Mirage"></a>
      <div><h3 class="serif">Transit Mirage <span class="rs-tag rev">Under revision</span></h3><p>Rethinking transit deserts with observed trips: separating apparent gaps from real ones.</p><p class="key">Implications for <b>equity</b> and transit planning.</p></div>
      <div class="rs-side"><span class="rs-venue">TR Part A · under revision</span><div class="rs-links"><a href="/publications/">Paper</a><a href="/transitdesert/">Project &#8599;</a></div></div>
    </article>
  </section>

  <section class="rs-sec">
    <div class="rs-h"><i></i><h2 class="serif">Sponsored &amp; Collaborative Projects</h2><span>Where the system is applied</span></div>
    <div class="rs-proj">
      <article class="rs-pc"><div class="rs-pc-top"><img src="/images/logos/dvrpc.png" alt="DVRPC"><span class="rs-per on">2026 – now</span></div><h3 class="serif">Regional Land Use Modeling and Future-Year Scenario Development</h3><p>Model adaptation, calibration and validation; future-year scenarios and model transfer.</p><p class="out">DVRPC · Univ. of Memphis</p></article>
      <article class="rs-pc"><div class="rs-pc-top"><span class="ico">Human Centered Cities Lab</span><span class="rs-per on">2026 – now</span></div><h3 class="serif">From Data to Design: Pedestrian Infrastructure for Well-Being</h3><p>GPS trajectory processing; linking mobility, built environment and experience data.</p><p class="out">PI: Arash Tavakoli</p></article>
      <article class="rs-pc"><div class="rs-pc-top"><img src="/images/logos/penndot.png" alt="PennDOT"><span class="rs-per on">2026 – now</span></div><h3 class="serif">Enhanced Vehicle Inspection Station Research</h3><p>Statewide analysis of service demand and coverage; saturation and audit-priority metrics.</p><p class="out">Decision support for PennDOT</p></article>
      <article class="rs-pc"><div class="rs-pc-top"><img src="/images/logos/vdot.png" alt="VDOT"><span class="rs-per">2025 – 2026</span></div><h3 class="serif">Big Data to Verify and Enhance Route Choice in Travel Demand Models</h3><p>Translating connected-vehicle data to the planning network; route-choice evaluation.</p><p class="out">Outputs: <a href="#translation">Selective Translation</a> · <a href="#connectors">Zone Connectors</a></p></article>
      <article class="rs-pc"><div class="rs-pc-top"><img src="/images/logos/fhwa.png" alt="FHWA"><span class="rs-per">2023 – 2025</span></div><h3 class="serif">Complete Trip Data Analysis and Multimodal Measure Testing</h3><p>Trajectory reconstruction, map matching and complete-trip inference at scale.</p><p class="out">Output: <a href="https://arxiv.org/abs/2607.15436" target="_blank" rel="noopener noreferrer">Complete Trip dataset</a></p></article>
      <article class="rs-pc"><div class="rs-pc-top"><span class="ico">Hobby Airport</span><span class="rs-per">2024 – 2025</span></div><h3 class="serif">William P. Hobby Airport Landside Traffic Analysis</h3><p>VISSIM microsimulation of access, circulation and curbside operations; scenario evaluation.</p><p class="out">Houston, TX</p></article>
    </div>
  </section>

  <section class="rs-sec">
    <div class="rs-h"><i></i><h2 class="serif">Earlier Work</h2><span>Computer vision for driving</span></div>
    <article class="rs-row">
      <a class="rs-thumb" href="https://ieeexplore.ieee.org/document/10226453" target="_blank" rel="noopener noreferrer"><img src="/images/Lane%20Detection.gif" alt="Lane detection results"></a>
      <div><h3 class="serif">Lane Detection <span class="rs-tag pub">Published</span></h3><p>Self pre-training with masked sequential autoencoders and customized PolyLoss for robust lane detection.</p><p class="key">Software copyright VLD_SP-MSAE (2024).</p></div>
      <div class="rs-side"><span class="rs-venue">IEEE T-ITS · 2023</span><div class="rs-links"><a href="https://ieeexplore.ieee.org/document/10226453" target="_blank" rel="noopener noreferrer">Paper &#8599;</a><a href="https://github.com/RuohanLixyf/Lane-Detection-Self-Supervised-MSAE" target="_blank" rel="noopener noreferrer">Code &#8599;</a></div></div>
    </article>
  </section>
</div>
<!--   
Intelligent quality detection of lane rendering data,Aug.2022- Sept.2022 
======
* Objective: To efficiently detect whether there are defects in the rendered generated map data for navigation
* Implemented pre-training with Masked Image Modeling using three hybrid CNN-LSTM neural network models
* Build the pre-training pipeline for the image recovery task and carried out the pre-training
* Tested different numbers of continuous sequence image inputs with different pre-training models
* Adjusted the pre-trained models for fine-tuning the image classification task
* Developed the pipeline for abnormal image detection to identify defected lane rendering image
* Delivery: An implementation report and participated in the HUAWEI 2022 Global AI Challenge
    
<div align=center>
<br/><img src='/images/mask.jpg'>
Figure.1 
   
<br/><img src='/images/normal_result1.jpg'>
Figure.2 
   
<br/><img src='/images/challenge_result1.jpg'>
Figure.3 
</div>


Research on the Traffic Capacity of Highway Region Ecological Environment—— A Case of G30 Zhangye,Sept.2021- Jun.2023 
======
* Objective: To study the impact of highway traffic on the surrounding environment, calculate the carrying capacity of traffic
* Delivery: A postgraduate thesis, and a paper titled The Maximum Traffic Capacity of Highway Region: Under Road Region Environment Constrains
  
<div align=center>
<br/><img src='/images/picture_1.png'>    
   
Figure.1 

<br/><img src='/images/picture_2.png'>
Figure.2 
</div>
    
Research on ecological risk assessment and traffic carrying capacity of road areas in ecological function zones,Sep.2021 - Sep.2022
======
Lanzhou Jiaotong University | Research Assistant

* Objective: To study the impact of highway traffic on the surrounding environment, calculate the carrying capacity of traffic 
* Wrote the research proposal.
* Arranged the required instruments and equipment for the research (portable weather stations, noise detectors, etc.), tested and debug the equipment
* Led the research team for a 5-day field data collection. Collected data includes regular air pollution data, meteorological data, traffic data, soil heavy metal data, noise data, etc.
* Established a road traffic and ecological risk evaluation index system for ecological function areas
* Determined the scope of the environmental impact of the highway is 600 meters using remote sensing datas
* Delivery: Completed a research report, and prepared a project proposal for the National Natural Science Foundation of China

<div align=center>
<br/><img src='/images/1.jpg'>
Figure.1 Time series data (NDVI) using Landsat8 remote sensing images.
<br/><img src='/images/4.png'>
Figure.2 Correlation analysis between NDVI value and meteorology indexes.
</div>
-->
