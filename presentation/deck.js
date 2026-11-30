// GitHub Copilot CLI — Interactive Cracktro Slide Deck (Universe 26 Edition).
// Zero-dependency JavaScript presentation powered by CracktroDeck (runtime.js).
// Keys: ← → / Space step & advance, ↑ ↓ switch bands, G slide map, / search, N speaker notes, W CLI wizard, K kiosk, C captions, V voice, M sound, F fullscreen.
(() => {
  const W = 1920,
    H = 1080;

  // ---------- styles ----------
  const css = `
  @font-face {
    font-family: "Mona Sans";
    src: url("fonts/MonaSansVF.woff2") format("woff2");
    font-weight: 200 900;
    font-stretch: 100% 125%;
    font-display: block;
  }
  @font-face {
    font-family: "Monaspace Neon";
    src: url("fonts/MonaspaceNeonVF.woff") format("woff");
    font-weight: 200 800;
    font-display: block;
  }
  :root {
    --mono: "Monaspace Neon", ui-monospace, SFMono-Regular, Menlo, monospace;
    --green: #3fb950;
    --green-hi: #5fed83;
    --cyan: #58a6ff;
    --cyan-hi: #79c0ff;
    --purple: #a371f7;
    --purple-hi: #d2a8ff;
    --gold: #e3b341;
    --panel: rgba(13, 17, 23, 0.84);
    --panel-2: rgba(22, 27, 34, 0.86);
    --border: rgba(240, 246, 252, 0.13);
  }
  html, body {
    font-family: "Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  /* Kinetic per-letter entrance & continuous gradient wave */
  .active h1 .ch,
  .active h2 .ch {
    animation: settle .65s cubic-bezier(.2,.9,.2,1) both calc(var(--i) * 24ms + .08s);
  }
  .active h1 .l-grad .ch,
  .active h2 .l-grad .ch {
    animation:
      settle .65s cubic-bezier(.2,.9,.2,1) both calc(var(--i) * 24ms + .08s),
      hue 14s linear infinite 1s;
  }

  /* --- Slide 1: Hero Cracktro --- */
  .hero-bg {
    position: absolute;
    inset: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    opacity: .34;
    pointer-events: none;
  }
  .hero-bg div {
    white-space: nowrap;
    font-size: 230px;
    line-height: .94;
    font-variation-settings: "wght" 800, "wdth" 112;
    color: transparent;
    -webkit-text-stroke: 2px rgba(255, 255, 255, 0.12);
    animation: scroll 42s linear infinite;
  }
  .hero-bg div:nth-child(2) {
    animation-direction: reverse;
    animation-duration: 48s;
    -webkit-text-stroke-color: rgba(63, 185, 80, 0.24);
  }
  .title-wrap {
    position: absolute;
    inset: 0 0 60px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 26px;
    padding: 0 100px;
  }
  .hero-pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 10px 22px;
    border-radius: 999px;
    background: rgba(46, 160, 67, 0.16);
    border: 1px solid rgba(95, 237, 131, 0.45);
    font: 600 20px/1 var(--mono);
    letter-spacing: .12em;
    text-transform: uppercase;
    color: #7ee787;
    box-shadow: 0 0 36px rgba(63, 185, 80, 0.25);
  }
  .hero-pill i {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: #5fed83;
    box-shadow: 0 0 12px #5fed83;
  }
  .title {
    margin: 0;
    text-align: center;
    font-size: 120px;
    line-height: 1.04;
    letter-spacing: -.02em;
  }
  .title .line {
    display: block;
    white-space: nowrap;
  }
  .title .l-grad .ch {
    background-image: linear-gradient(90deg, #0fbf3e, #5fed83, #bfffd1, #79c0ff, #0fbf3e);
    filter: drop-shadow(0 0 28px rgba(95, 237, 131, 0.34));
  }
  .title .l-out {
    letter-spacing: .015em;
  }
  .title .l-out .ch {
    color: #0b1218;
    paint-order: stroke fill;
    -webkit-text-stroke: 5px #5fed83;
    filter: drop-shadow(0 0 22px rgba(95, 237, 131, 0.28));
  }
  .hero-sub {
    margin: 6px 0 0;
    max-width: 1120px;
    text-align: center;
    font-size: 30px;
    line-height: 1.38;
    color: #c9d1d9;
    font-weight: 450;
  }
  .hero-sub code {
    font-family: var(--mono);
    font-size: .88em;
    color: #7ee787;
    background: rgba(46, 160, 67, 0.16);
    border: 1px solid rgba(63, 185, 80, 0.35);
    padding: 3px 11px;
    border-radius: 8px;
  }
  .hero-hints {
    display: flex;
    gap: 14px;
    margin-top: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .hero-hints span {
    font: 500 17px/1 var(--mono);
    color: #9198a1;
    background: rgba(13, 17, 23, 0.78);
    border: 1px solid rgba(240, 246, 252, 0.14);
    border-radius: 10px;
    padding: 10px 15px;
  }
  .hero-hints kbd {
    font: 700 15px/1 var(--mono);
    color: #f0f6fc;
    background: rgba(240, 246, 252, 0.12);
    border-radius: 5px;
    padding: 3px 7px;
    margin-right: 6px;
  }
  .marquee {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 64px;
    overflow: hidden;
    white-space: nowrap;
    mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  }
  .marquee .track {
    display: inline-block;
    font: 600 24px/1 var(--mono);
    letter-spacing: .2em;
    text-transform: uppercase;
    color: rgba(240, 246, 252, 0.45);
    animation: scroll 72s linear infinite;
  }
  .marquee .track b {
    color: #5fed83;
    font-weight: 700;
    margin: 0 .85em;
  }
  @keyframes scroll {
    to { transform: translateX(-50%); }
  }

  /* --- Shared Slide Layout Shell --- */
  .s-pad {
    position: absolute;
    inset: 0;
    padding: 64px 104px 86px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .s-top {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
  }
  .s-head .kicker {
    font-size: 20px;
    color: var(--kicker-c, #7ee787);
    margin-bottom: 12px;
  }
  .s-head h2 {
    margin: 0;
    font-size: 74px;
    line-height: .96;
    letter-spacing: -.025em;
    font-variation-settings: "wght" 780, "wdth" 104;
    --lg: var(--head-lg, #5fed83);
  }
  .s-head h2 .line {
    display: inline;
  }
  .s-sub {
    margin: 10px 0 0;
    font-size: 24px;
    color: #9ca7b4;
    font-weight: 450;
  }
  .step-pill-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(13, 17, 23, 0.8);
    border: 1px solid var(--border);
    padding: 8px 12px;
    border-radius: 999px;
  }
  .step-pill {
    border: 1px solid transparent;
    background: transparent;
    color: #8b949e;
    font: 600 15px/1 var(--mono);
    padding: 9px 15px;
    border-radius: 999px;
    cursor: pointer;
    transition: all .2s ease;
  }
  .step-pill:hover {
    color: #f0f6fc;
    background: rgba(240, 246, 252, 0.06);
  }
  .step-pill.on {
    color: #0d1117;
    background: var(--pill-acc, #5fed83);
    font-weight: 700;
    box-shadow: 0 0 20px rgba(95, 237, 131, 0.35);
  }

  /* --- Slide: What is the Copilot CLI? --- */
  .what-grid {
    display: grid;
    grid-template-columns: 700px 1fr;
    gap: 44px;
    flex: 1;
    margin-top: 28px;
    min-height: 0;
    align-items: stretch;
  }
  .what-left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .delegate-badge {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border-radius: 999px;
    font: 600 18px/1 var(--mono);
    color: #5fed83;
    background: rgba(46, 160, 67, 0.16);
    border: 1px solid rgba(95, 237, 131, 0.42);
    box-shadow: 0 0 28px rgba(46, 160, 67, 0.22);
  }
  .what-card {
    display: grid;
    grid-template-columns: 54px 1fr;
    gap: 18px;
    align-items: flex-start;
    padding: 20px 24px;
    border-radius: 16px;
    background: var(--panel);
    border: 1px solid var(--border);
    cursor: pointer;
    transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease, background .22s ease;
  }
  .what-card:hover {
    border-color: rgba(95, 237, 131, 0.45);
  }
  .what-card.hot {
    background: linear-gradient(135deg, rgba(35, 134, 54, 0.24), rgba(13, 17, 23, 0.92) 70%);
    border-color: #5fed83;
    transform: translateX(8px);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.5), 0 0 32px rgba(63, 185, 80, 0.22);
  }
  .what-num {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font: 700 18px/1 var(--mono);
    color: #5fed83;
    background: rgba(63, 185, 80, 0.14);
    border: 1px solid rgba(63, 185, 80, 0.35);
  }
  .what-card.hot .what-num {
    background: #5fed83;
    color: #09110d;
  }
  .what-card h3 {
    margin: 0 0 6px;
    font-size: 24px;
    font-weight: 720;
    color: #f0f6fc;
  }
  .what-card p {
    margin: 0;
    font-size: 18.5px;
    line-height: 1.4;
    color: #9ca7b4;
  }

  /* Floating Terminal Window (.shot) */
  .term-shot {
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    background: #090d13;
    border: 1px solid #30363d;
    box-shadow: 0 42px 100px -16px rgba(0, 0, 0, 0.85), 0 0 80px -24px rgba(63, 185, 80, 0.32);
    display: flex;
    flex-direction: column;
  }
  .active .term-shot {
    animation: shot-in 1s cubic-bezier(.2,.9,.2,1) both .2s, float 7s ease-in-out infinite 1.4s;
  }
  @keyframes shot-in {
    from { opacity: 0; transform: translateY(48px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  .term-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    background: #131922;
    border-bottom: 1px solid #262c36;
  }
  .term-lights {
    display: flex;
    gap: 9px;
  }
  .term-lights i {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    display: inline-block;
  }
  .term-lights i:nth-child(1) { background: #ff5f56; }
  .term-lights i:nth-child(2) { background: #ffbd2e; }
  .term-lights i:nth-child(3) { background: #27c93f; }
  .term-title {
    font: 500 16px/1 var(--mono);
    color: #8b949e;
  }
  .term-mode-pill {
    font: 700 14px/1 var(--mono);
    padding: 6px 12px;
    border-radius: 999px;
    color: #5fed83;
    background: rgba(46, 160, 67, 0.18);
    border: 1px solid rgba(95, 237, 131, 0.45);
  }
  .term-body {
    padding: 24px 28px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font: 450 18px/1.55 var(--mono);
    color: #e6edf3;
  }
  .term-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-radius: 12px;
    border: 1px solid rgba(88, 166, 255, 0.3);
    background: rgba(22, 27, 34, 0.72);
    margin-bottom: 16px;
  }
  .term-banner-l {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .copilot-glyph {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, rgba(63, 185, 80, 0.25), rgba(88, 166, 255, 0.25));
    border: 1px solid rgba(95, 237, 131, 0.45);
    font-weight: 800;
    color: #5fed83;
  }
  .term-stage {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .t-line {
    opacity: .36;
    transform: translateX(0);
    transition: opacity .25s ease, transform .25s ease, border-color .25s ease, background .25s ease;
    padding: 11px 15px;
    border-radius: 11px;
    border: 1px solid rgba(240, 246, 252, 0.07);
    background: rgba(13, 17, 23, 0.55);
  }
  .t-line.vis {
    opacity: 1;
  }
  .t-line.cur {
    opacity: 1;
    border-color: rgba(95, 237, 131, 0.55);
    background: rgba(35, 134, 54, 0.14);
    transform: translateX(4px);
  }
  .t-cmd { color: #79c0ff; font-weight: 700; }
  .t-ok { color: #5fed83; font-weight: 700; }
  .t-mut { color: #8b949e; font-size: 16px; }
  .t-purp { color: #d2a8ff; }
  .term-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid #21262d;
    font-size: 15px;
    color: #8b949e;
  }
  .ctx-mini {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
  .ctx-mini-bar {
    width: 130px;
    height: 8px;
    border-radius: 99px;
    background: #21262d;
    overflow: hidden;
  }
  .ctx-mini-fill {
    height: 100%;
    background: linear-gradient(90deg, #3fb950, #58a6ff);
    transition: width .35s ease;
  }

  /* --- Slide: What's in the box (3x2 Bento + Ships with GitHub bar) --- */
  .lineage-pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    border-radius: 999px;
    background: rgba(22, 27, 34, 0.85);
    border: 1px solid var(--border);
    font: 600 17px/1 var(--mono);
    color: #c9d1d9;
  }
  .lineage-pill b {
    color: #5fed83;
  }
  .box-bento {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 20px;
    flex: 1;
    margin: 24px 0 20px;
    min-height: 0;
  }
  .bento-card {
    position: relative;
    padding: 24px 26px;
    border-radius: 18px;
    background: var(--panel);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
    transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease, background .22s ease;
  }
  .bento-card:hover {
    border-color: rgba(121, 192, 255, 0.45);
    transform: translateY(-3px);
  }
  .bento-card.hot {
    border-color: var(--bc, #5fed83);
    background: radial-gradient(120% 120% at 0% 0%, var(--bg-tint, rgba(63, 185, 80, 0.2)), rgba(13, 17, 23, 0.92) 68%);
    transform: translateY(-5px);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55), 0 0 36px var(--bg-tint, rgba(63, 185, 80, 0.24));
  }
  .bento-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
  }
  .bento-ico {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font: 700 20px/1 var(--mono);
    color: var(--bc, #5fed83);
    background: rgba(240, 246, 252, 0.06);
    border: 1px solid rgba(240, 246, 252, 0.14);
  }
  .bento-tag {
    font: 700 13.5px/1 var(--mono);
    letter-spacing: .08em;
    text-transform: uppercase;
    padding: 6px 12px;
    border-radius: 999px;
    color: var(--bc, #5fed83);
    background: rgba(240, 246, 252, 0.06);
    border: 1px solid rgba(240, 246, 252, 0.12);
  }
  .bento-card h3 {
    margin: 0 0 8px;
    font-size: 26px;
    font-weight: 740;
    color: #f0f6fc;
    letter-spacing: -.01em;
  }
  .bento-card p {
    margin: 0;
    font-size: 18.5px;
    line-height: 1.42;
    color: #9ca7b4;
  }
  .bento-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;
  }
  .bento-chips span {
    font: 600 14.5px/1 var(--mono);
    padding: 6px 11px;
    border-radius: 8px;
    color: #e6edf3;
    background: rgba(240, 246, 252, 0.07);
    border: 1px solid rgba(240, 246, 252, 0.11);
  }
  .gh-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 28px;
    border-radius: 16px;
    background: linear-gradient(90deg, rgba(22, 27, 34, 0.92), rgba(35, 134, 54, 0.18), rgba(88, 166, 255, 0.18));
    border: 1px solid rgba(240, 246, 252, 0.18);
    transition: border-color .22s ease, box-shadow .22s ease;
  }
  .gh-bar.hot {
    border-color: #5fed83;
    box-shadow: 0 0 38px rgba(95, 237, 131, 0.28);
  }
  .gh-bar-l {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 21px;
    font-weight: 700;
    color: #f0f6fc;
  }
  .gh-bar-pills {
    display: flex;
    gap: 14px;
  }
  .gh-bar-pills span {
    font: 600 16px/1 var(--mono);
    padding: 9px 16px;
    border-radius: 999px;
    background: rgba(13, 17, 23, 0.78);
    border: 1px solid rgba(240, 246, 252, 0.16);
    color: #79c0ff;
  }

  /* --- Slide: Slash Command Cheat Sheet --- */
  .cheat-layout {
    display: grid;
    grid-template-columns: 1.18fr 0.82fr;
    gap: 24px;
    flex: 1;
    margin: 22px 0 18px;
    min-height: 0;
  }
  .cheat-matrix {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 16px;
    min-height: 0;
  }
  .cmd-quad {
    padding: 18px 20px;
    border-radius: 16px;
    background: var(--panel);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: border-color .2s ease, box-shadow .2s ease;
  }
  .cmd-quad.hot {
    border-color: var(--qc, #79c0ff);
    box-shadow: 0 0 30px var(--qt, rgba(88, 166, 255, 0.22));
  }
  .cmd-qhead {
    font: 700 14px/1 var(--mono);
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--qc, #79c0ff);
    margin-bottom: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cmd-rows {
    display: grid;
    grid-template-rows: repeat(4, 1fr);
    gap: 9px;
    flex: 1;
  }
  .cmd-btn {
    display: grid;
    grid-template-columns: 144px 1fr;
    align-items: center;
    gap: 10px;
    width: 100%;
    text-align: left;
    padding: 9px 12px;
    border-radius: 10px;
    background: rgba(240, 246, 252, 0.04);
    border: 1px solid rgba(240, 246, 252, 0.08);
    cursor: pointer;
    transition: all .15s ease;
  }
  .cmd-btn:hover {
    background: rgba(240, 246, 252, 0.09);
    border-color: var(--qc, #79c0ff);
  }
  .cmd-btn.sel {
    background: var(--qt, rgba(88, 166, 255, 0.18));
    border-color: var(--qc, #79c0ff);
  }
  .cmd-btn code {
    font: 700 15.5px/1.2 var(--mono);
    color: var(--qc, #79c0ff);
  }
  .cmd-btn span {
    font-size: 15.5px;
    color: #c9d1d9;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .cheat-preview {
    border-radius: 18px;
    background: #080c11;
    border: 1px solid rgba(121, 192, 255, 0.36);
    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.65);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .cp-body {
    padding: 22px 24px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-family: var(--mono);
  }
  .cp-cmd-title {
    font-size: 28px;
    font-weight: 760;
    color: #79c0ff;
    margin-bottom: 6px;
  }
  .cp-desc {
    font-family: "Mona Sans", sans-serif;
    font-size: 19px;
    line-height: 1.42;
    color: #c9d1d9;
    margin-bottom: 16px;
  }
  .cp-console {
    background: #0d1219;
    border: 1px solid #212832;
    border-radius: 12px;
    padding: 16px 18px;
    font-size: 15.5px;
    line-height: 1.6;
    color: #e6edf3;
    white-space: pre-wrap;
    flex: 1;
  }
  .ctx-spot {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 22px;
    padding: 15px 24px;
    border-radius: 15px;
    background: rgba(13, 17, 23, 0.9);
    border: 1px solid rgba(227, 179, 65, 0.38);
    cursor: pointer;
    transition: border-color .2s ease, box-shadow .2s ease;
  }
  .ctx-spot.hot {
    border-color: #e3b341;
    box-shadow: 0 0 32px rgba(227, 179, 65, 0.28);
  }
  .ctx-spot code {
    font: 700 20px/1 var(--mono);
    color: #e3b341;
  }
  .ctx-spot-text {
    font-size: 18px;
    color: #c9d1d9;
  }
  .ctx-meter {
    display: flex;
    align-items: center;
    gap: 12px;
    font: 600 15px/1 var(--mono);
    color: #5fed83;
  }
  .ctx-meter-track {
    width: 210px;
    height: 11px;
    border-radius: 99px;
    background: #21262d;
    overflow: hidden;
    display: flex;
  }
  .ctx-seg-a { width: 6%; background: #a371f7; }
  .ctx-seg-b { width: 5%; background: #58a6ff; }
  .ctx-seg-c { width: 7%; background: #3fb950; }

  /* --- Slide: Many Modes. Many Use Cases. --- */
  .modes-cols {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    margin: 24px 0 20px;
  }
  .mode-card {
    padding: 24px 26px;
    border-radius: 18px;
    background: var(--panel);
    border: 1px solid var(--border);
    cursor: pointer;
    transition: all .22s ease;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .mode-card.hot {
    border-color: var(--mc, #5fed83);
    background: radial-gradient(125% 120% at 0% 0%, var(--mt, rgba(63, 185, 80, 0.22)), rgba(13, 17, 23, 0.94) 68%);
    transform: translateY(-5px);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55), 0 0 36px var(--mt, rgba(63, 185, 80, 0.24));
  }
  .mode-pill-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .mode-badge {
    font: 700 13px/1 var(--mono);
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: 7px 12px;
    border-radius: 999px;
    color: var(--mc, #5fed83);
    background: rgba(240, 246, 252, 0.06);
    border: 1px solid var(--mc, #5fed83);
  }
  .mode-card h3 {
    margin: 0;
    font-size: 32px;
    font-weight: 760;
    color: #f0f6fc;
  }
  .mode-inv {
    font: 700 18px/1.3 var(--mono);
    padding: 11px 14px;
    border-radius: 10px;
    background: #080c11;
    border: 1px solid rgba(240, 246, 252, 0.12);
    color: var(--mc, #5fed83);
  }
  .mode-list {
    margin: 0;
    padding-left: 20px;
    display: grid;
    gap: 7px;
    font-size: 18px;
    line-height: 1.38;
    color: #b1bac4;
  }
  .mode-live {
    flex: 1;
    min-height: 0;
    border-radius: 16px;
    background: #080c11;
    border: 1px solid rgba(240, 246, 252, 0.16);
    padding: 20px 26px;
    display: grid;
    grid-template-columns: 360px 1fr;
    gap: 26px;
    align-items: center;
  }
  .mode-live-meta h4 {
    margin: 0 0 8px;
    font-size: 24px;
    color: #f0f6fc;
  }
  .mode-live-meta p {
    margin: 0;
    font-size: 18px;
    line-height: 1.45;
    color: #8b949e;
  }
  .mode-live-code {
    font: 450 16.5px/1.58 var(--mono);
    color: #e6edf3;
    background: #0d1219;
    border: 1px solid #212832;
    border-radius: 12px;
    padding: 16px 20px;
    white-space: pre-wrap;
  }

  /* --- Slide: The Agentic Workflow (4-stage pipeline + Local/Cloud spans) --- */
  .wf-stages {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    flex: 1;
    margin: 26px 0 18px;
    min-height: 0;
  }
  .wf-card {
    position: relative;
    padding: 24px 24px;
    border-radius: 18px;
    background: var(--panel);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
    transition: all .22s ease;
  }
  .wf-card.hot {
    border-color: var(--wc, #5fed83);
    background: radial-gradient(130% 120% at 0% 0%, var(--wt, rgba(63, 185, 80, 0.22)), rgba(13, 17, 23, 0.94) 70%);
    transform: translateY(-6px);
    box-shadow: 0 24px 52px rgba(0, 0, 0, 0.6), 0 0 38px var(--wt, rgba(63, 185, 80, 0.25));
  }
  .wf-step-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .wf-num {
    font: 800 32px/1 var(--mono);
    color: var(--wc, #5fed83);
  }
  .wf-cmd {
    font: 700 16px/1 var(--mono);
    padding: 7px 13px;
    border-radius: 999px;
    color: var(--wc, #5fed83);
    background: rgba(240, 246, 252, 0.06);
    border: 1px solid var(--wc, #5fed83);
  }
  .wf-card h3 {
    margin: 12px 0 6px;
    font-size: 30px;
    font-weight: 760;
    color: #f0f6fc;
  }
  .wf-card p {
    margin: 0;
    font-size: 18px;
    line-height: 1.42;
    color: #9ca7b4;
  }
  .wf-mini-term {
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: 11px;
    background: #080c11;
    border: 1px solid rgba(240, 246, 252, 0.1);
    font: 500 14.5px/1.5 var(--mono);
    color: #c9d1d9;
    white-space: pre-line;
  }
  .wf-lanes {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: 20px;
  }
  .wf-lane {
    padding: 15px 24px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font: 700 16px/1 var(--mono);
    letter-spacing: .06em;
  }
  .wf-lane.local {
    background: rgba(46, 160, 67, 0.14);
    border: 1px solid rgba(95, 237, 131, 0.42);
    color: #5fed83;
  }
  .wf-lane.cloud {
    background: rgba(163, 113, 247, 0.16);
    border: 1px solid rgba(210, 168, 255, 0.45);
    color: #d2a8ff;
  }
  .wf-lane span:last-child {
    font-family: "Mona Sans", sans-serif;
    font-weight: 500;
    letter-spacing: 0;
    color: #c9d1d9;
    font-size: 17px;
  }

  /* --- Slide: Context Window & Safe Sandboxes --- */
  .cs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
    flex: 1;
    margin-top: 24px;
    min-height: 0;
  }
  .cs-panel {
    padding: 28px 30px;
    border-radius: 20px;
    background: var(--panel);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: all .22s ease;
  }
  .cs-panel.hot {
    border-color: var(--pc, #5fed83);
    box-shadow: 0 24px 54px rgba(0, 0, 0, 0.55), 0 0 38px var(--pt, rgba(63, 185, 80, 0.22));
  }
  .cs-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  .cs-head h3 {
    margin: 0;
    font-size: 31px;
    font-weight: 760;
    color: #f0f6fc;
  }
  .cs-compare {
    display: grid;
    gap: 14px;
    margin: 14px 0;
  }
  .cs-bar-card {
    padding: 16px 18px;
    border-radius: 13px;
    background: #090d13;
    border: 1px solid #21262d;
  }
  .cs-bar-top {
    display: flex;
    justify-content: space-between;
    font: 600 15.5px/1.2 var(--mono);
    margin-bottom: 10px;
  }
  .cs-meter {
    height: 16px;
    border-radius: 99px;
    background: #1c2128;
    overflow: hidden;
    display: flex;
  }
  .sbx-cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin: 14px 0;
  }
  .sbx-box {
    padding: 18px 20px;
    border-radius: 14px;
    background: #090d13;
    border: 1px solid rgba(240, 246, 252, 0.12);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sbx-box h4 {
    margin: 0;
    font-size: 21px;
    color: #f0f6fc;
  }
  .sbx-box code {
    align-self: flex-start;
    font: 700 15px/1 var(--mono);
    color: #79c0ff;
    background: rgba(88, 166, 255, 0.13);
    padding: 5px 10px;
    border-radius: 7px;
  }
  .sbx-box p {
    margin: 0;
    font-size: 16.5px;
    line-height: 1.42;
    color: #9ca7b4;
  }
  .cs-takeaway {
    padding: 14px 18px;
    border-radius: 12px;
    background: rgba(240, 246, 252, 0.05);
    border: 1px solid rgba(240, 246, 252, 0.1);
    font-size: 17.5px;
    line-height: 1.4;
    color: #c9d1d9;
  }

  /* --- Slide: Finale Live Demo Launchpad --- */
  .fin-wrap {
    position: absolute;
    inset: 0;
    padding: 72px 120px 92px;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 54px;
    align-items: center;
  }
  .fin-left h2 {
    margin: 16px 0 22px;
    font-size: 118px;
    line-height: .92;
    letter-spacing: -.025em;
  }
  .fin-left h2 .line {
    display: block;
  }
  .fin-left h2 .l-grad .ch {
    background-image: linear-gradient(90deg, #0fbf3e, #5fed83, #79c0ff, #d2a8ff, #0fbf3e);
  }
  .fin-left h2 .l-out {
    letter-spacing: .01em;
  }
  .fin-left h2 .l-out .ch {
    color: #0b1218;
    paint-order: stroke fill;
    -webkit-text-stroke: 5px #5fed83;
  }
  .fin-left p {
    margin: 0 0 28px;
    font-size: 25px;
    line-height: 1.45;
    color: #b1bac4;
    max-width: 720px;
  }
  .fin-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }
  .fin-btn {
    padding: 15px 24px;
    border-radius: 12px;
    font: 650 18px/1 "Mona Sans", sans-serif;
    border: 1px solid rgba(240, 246, 252, 0.18);
    background: rgba(22, 27, 34, 0.85);
    color: #f0f6fc;
    cursor: pointer;
    transition: all .18s ease;
  }
  .fin-btn.pri {
    background: linear-gradient(135deg, #238636, #2ea043);
    border-color: #5fed83;
    box-shadow: 0 0 32px rgba(63, 185, 80, 0.35);
  }
  .fin-btn:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
  }
  .fin-checklist {
    display: grid;
    gap: 12px;
    margin-top: 12px;
  }
  .fin-step {
    display: grid;
    grid-template-columns: 44px 148px 1fr;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-radius: 12px;
    background: #0d1219;
    border: 1px solid #212832;
    font-size: 17px;
  }
  .fin-step b {
    font: 700 16px/1 var(--mono);
    color: #5fed83;
  }
  .fin-step code {
    font: 700 17px/1 var(--mono);
    color: #79c0ff;
  }
  `;

  // ---------- Band Themes, Structure & Tours ----------
  const BANDS = {
    platform: [
      "Meet Copilot CLI",
      "An agentic harness in your terminal — built to delegate, not just chat",
      "meet-copilot-cli"
    ],
    commands: [
      "Commands & Modes",
      "Slash commands at keyboard speed, headless CI/CD, and Copilot SDK",
      "commands-and-modes"
    ],
    workflow: [
      "Agentic Workflow",
      "Research, plan, parallelize locally, manage context, and delegate safely",
      "agentic-workflow"
    ]
  };

  const SOLO = {
    intro: "Title",
    residency: "Data residency",
    finale: "CLI demo",
    app: "GitHub Copilot app"
  };

  const TOURS = {
    express: {
      title: "Pre-demo 5-slide run",
      summary: "Jump straight through the core 5 slides in talkthrough order before switching to your live terminal.",
      slides: [
        "github-copilot-cli",
        "what-is-the-copilot-cli",
        "whats-in-the-box",
        "slash-command-cheat-sheet",
        "many-modes-many-use-cases",
        "the-agentic-workflow",
        "lets-jump-into-the-demo"
      ]
    },
    delegation: {
      title: "Parallel agents & cloud delegation",
      summary: "Focus on parallel sub-agents (/fleet), worktree sessions, and async cloud handoff (/delegate).",
      slides: [
        "what-is-the-copilot-cli",
        "the-agentic-workflow",
        "context-and-sandboxes",
        "lets-jump-into-the-demo"
      ]
    },
    tokens: {
      title: "Context window, tokens & sandboxes",
      summary: "Answer audience Q&A on /context token budgets, Copilot Fusion 30% savings on paid plans through Dec 31, and /sandbox risk reduction.",
      slides: [
        "slash-command-cheat-sheet",
        "context-and-sandboxes"
      ]
    }
  };

  const THEME = {
    intro: {
      base: [8, 13, 18],
      pal: ["#0d4429", "#196c2e", "#0a3069", "#2ea043"],
      grid: [95, 237, 131, 0.032, 0.085],
      ang: -0.22,
      cell: 36,
      accent: ["#5fed83", "#3fb950", "#bfffd1", "#0d4429"],
      music: "title",
      prog: [0]
    },
    residency: {
      base: [9, 14, 24],
      pal: ["#0d419d", "#1f6feb", "#196c2e", "#388bfd"],
      grid: [121, 192, 255, 0.03, 0.075],
      ang: 0.12,
      cell: 34,
      accent: ["#79c0ff", "#58a6ff", "#cae8ff", "#0d419d"],
      music: "enterprise",
      prog: [0]
    },
    platform: {
      base: [10, 15, 20],
      pal: ["#0f5323", "#1a7f37", "#0d419d", "#238636"],
      grid: [240, 246, 252, 0.028, 0.072],
      ang: 0.24,
      cell: 34,
      accent: ["#5fed83", "#3fb950", "#aff5b4", "#0f5323"],
      music: "platform",
      prog: [0, 3, 7]
    },
    commands: {
      base: [9, 14, 24],
      pal: ["#0d419d", "#1f6feb", "#196c2e", "#388bfd"],
      grid: [121, 192, 255, 0.032, 0.08],
      ang: 0,
      cell: 32,
      accent: ["#79c0ff", "#58a6ff", "#cae8ff", "#0d419d"],
      music: "engineering",
      prog: [0, 5, 7]
    },
    workflow: {
      base: [13, 12, 24],
      pal: ["#5a32a3", "#6e40c9", "#0d419d", "#196c2e"],
      grid: [210, 168, 255, 0.03, 0.078],
      ang: 0.42,
      cell: 36,
      accent: ["#d2a8ff", "#a371f7", "#e2c5ff", "#5a32a3"],
      music: "enterprise",
      prog: [0, 4, 7]
    },
    finale: {
      base: [8, 14, 18],
      pal: ["#196c2e", "#0d419d", "#5a32a3", "#2ea043"],
      grid: [95, 237, 131, 0.035, 0.09],
      ang: -0.16,
      cell: 34,
      accent: ["#5fed83", "#79c0ff", "#d2a8ff", "#196c2e"],
      music: "finale",
      prog: [0]
    }
  };

  // ---------- Web Audio Cracktro Synthesizer (M key toggles mute) ----------
  const sfx = (() => {
    let ac = null,
      master = null,
      out = null,
      dry = null,
      muted = localStorage.getItem("cli-cracktro-mute") === "1",
      tr = 0;
    const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
    const hz = m => 440 * 2 ** ((m - 69) / 12);
    const init = () => {
      if (ac) {
        if (ac.state === "suspended") ac.resume();
        return ac;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0.46;
      out = ac.createGain();
      out.connect(master);
      const comp = ac.createDynamicsCompressor();
      dry = ac.createGain();
      dry.gain.value = 0.5;
      dry.connect(comp);
      const dl = ac.createDelay(1),
        fb = ac.createGain(),
        wet = ac.createGain(),
        lp = ac.createBiquadFilter();
      dl.delayTime.value = 0.26;
      fb.gain.value = 0.36;
      wet.gain.value = 0.3;
      lp.type = "lowpass";
      lp.frequency.value = 2600;
      master.connect(comp);
      master.connect(dl);
      dl.connect(lp);
      lp.connect(fb);
      fb.connect(dl);
      lp.connect(wet);
      wet.connect(comp);
      comp.connect(ac.destination);
      return ac;
    };
    const cut = () => {
      if (!ac) return;
      cueSince = ac.currentTime;
      const old = out,
        t = ac.currentTime;
      old.gain.cancelScheduledValues(t);
      old.gain.setValueAtTime(old.gain.value, t);
      old.gain.linearRampToValueAtTime(0, t + 0.25);
      setTimeout(() => old.disconnect(), 400);
      out = ac.createGain();
      out.connect(master);
    };
    const noise = (() => {
      let b = null;
      return () => {
        if (b) return b;
        b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
        const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        return b;
      };
    })();
    const env = (g, t, a, peak, rel) => {
      g.gain.value = 0.0001;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + rel);
    };
    const tone = (m, t, { type = "triangle", dur = 0.45, vol = 0.16, cutoff = 3000, detune = 6 } = {}) => {
      const f = ac.createBiquadFilter(),
        g = ac.createGain();
      f.type = "lowpass";
      f.Q.value = 5;
      f.frequency.setValueAtTime(cutoff, t);
      f.frequency.exponentialRampToValueAtTime(420, t + dur);
      [-detune, detune].forEach(dt => {
        const o = ac.createOscillator();
        o.type = type;
        o.frequency.value = hz(m + tr);
        o.detune.value = dt;
        o.connect(f);
        o.start(t);
        o.stop(t + dur + 0.05);
      });
      f.connect(g);
      g.connect(out);
      env(g, t, 0.008, vol, dur);
    };
    const osc = (type, f0, t, dur, vol, { f1 = f0, dest = out, a = 0.005 } = {}) => {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      o.connect(g);
      g.connect(dest);
      env(g, t, a, vol, dur);
      o.start(t);
      o.stop(t + a + dur + 0.05);
    };
    const bell = (m, t, vol = 0.07, dur = 1.5, dest = out) =>
      [
        [1, 1],
        [2.76, 0.38],
        [5.4, 0.16]
      ].forEach(([r, v]) => osc("sine", hz(m + tr) * r, t, dur / r ** 0.4, vol * v, { dest }));
    const panTo = p => {
      const n = ac.createStereoPanner?.();
      if (!n) return out;
      n.pan.value = p;
      n.connect(out);
      return n;
    };
    const click = (t, f = 3000, vol = 0.1, q = 4) => {
      const src = ac.createBufferSource(),
        bp = ac.createBiquadFilter(),
        g = ac.createGain();
      src.buffer = noise();
      bp.type = "bandpass";
      bp.frequency.value = f;
      bp.Q.value = q;
      src.connect(bp);
      bp.connect(g);
      g.connect(out);
      env(g, t, 0.001, vol, 0.03);
      src.start(t, Math.random() * 0.5);
      src.stop(t + 0.05);
    };
    const pad = (ms, t, dur, vol = 0.04, type = "sawtooth", cutf = 1800) =>
      ms.forEach(m => {
        const f = ac.createBiquadFilter(),
          g = ac.createGain();
        f.type = "lowpass";
        f.frequency.setValueAtTime(300, t);
        f.frequency.linearRampToValueAtTime(cutf, t + dur * 0.5);
        f.frequency.linearRampToValueAtTime(400, t + dur);
        [-8, 8].forEach(d => {
          const o = ac.createOscillator();
          o.type = type;
          o.frequency.value = hz(m + tr);
          o.detune.value = d;
          o.connect(f);
          o.start(t);
          o.stop(t + dur + 0.1);
        });
        f.connect(g);
        g.connect(out);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.4);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      });
    const whoosh = (t, dir) => {
      const src = ac.createBufferSource(),
        f = ac.createBiquadFilter(),
        g = ac.createGain(),
        pan = ac.createStereoPanner?.();
      src.buffer = noise();
      f.type = "bandpass";
      f.Q.value = 1.4;
      const [a, b] = dir > 0 ? [320, 4800] : [4800, 320];
      f.frequency.setValueAtTime(a, t);
      f.frequency.exponentialRampToValueAtTime(b, t + 0.4);
      src.connect(f);
      f.connect(g);
      if (pan) {
        pan.pan.setValueAtTime(-0.75 * dir, t);
        pan.pan.linearRampToValueAtTime(0.75 * dir, t + 0.42);
        g.connect(pan);
        pan.connect(out);
      } else g.connect(out);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.1, t + 0.17);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.46);
      src.start(t, Math.random() * 0.4);
      src.stop(t + 0.52);
    };
    const MUSIC = {
      title: t => {
        pad([48, 55, 64, 71], t + 0.08, 3.0, 0.042);
        [72, 76, 79, 83, 86, 91].forEach((m, i) => bell(m, t + 0.42 + i * 0.1, 0.045, 1.35));
      },
      platform: t => {
        [60, 64, 67].forEach((m, i) => {
          click(t + 0.18 + i * 0.15, 1900, 0.055, 6);
          tone(m, t + 0.18 + i * 0.15, { type: "square", dur: 0.12, vol: 0.048, cutoff: 2500, detune: 3 });
        });
        pad([60, 67, 71, 76], t + 0.55, 1.6, 0.022, "triangle", 2500);
        bell(84, t + 0.95, 0.045, 1.3);
        bell(91, t + 1.08, 0.038, 1.5);
      },
      engineering: t => {
        [43, 48, 55, 60].forEach((m, i) => tone(m, t + 0.1 + i * 0.13, { type: "sawtooth", dur: 0.2, vol: 0.06, cutoff: 1300 + i * 650 }));
        bell(84, t + 0.7, 0.052);
        bell(91, t + 0.84, 0.042, 1.6);
      },
      enterprise: t => {
        tone(36, t + 0.14, { type: "triangle", dur: 1.1, vol: 0.14, cutoff: 620 });
        [
          [72, -0.75],
          [76, -0.25],
          [79, 0.25],
          [84, 0.75]
        ].forEach(([m, p], i) => bell(m, t + 0.28 + i * 0.09, 0.03, 1.15, panTo(p)));
        pad([48, 55, 60, 64, 67], t + 0.28, 2.2, 0.024, "triangle", 1800);
      },
      finale: t => {
        pad([48, 55, 60, 64, 67], t + 0.1, 3.8, 0.038, "triangle", 2400);
        for (let i = 0; i < 18; i++) bell(72 + SCALE[i % 10], t + 0.35 + i * 0.075, 0.032, 1.15);
      }
    };
    let cueSince = 0;
    const play = fn => {
      if (muted || !init()) return;
      fn(ac.currentTime + 0.01);
    };
    const cue = fn => {
      if (ac && ac.currentTime - cueSince > 15) return;
      play(fn);
    };
    return {
      unlock: init,
      cut,
      touch: () => ac && (cueSince = ac.currentTime),
      techno() {},
      pop: (n = 0) =>
        cue(t => {
          const f = hz(72 + SCALE[n % 8]);
          osc("sine", f * 0.75, t, 0.09, 0.03, { f1: f * 1.25 });
          bell(84 + SCALE[n % 6], t + 0.03, 0.012, 0.55);
        }),
      slide: (dir, music, shift = 0) =>
        play(t => {
          whoosh(t, dir);
          tr = shift;
          try {
            MUSIC[music]?.(t);
          } finally {
            tr = 0;
          }
        }),
      step: (dir = 1) =>
        play(t => {
          const m = 72 + SCALE[(Math.random() * 6) | 0];
          tone(dir > 0 ? m : m - 5, t, { type: "square", dur: 0.16, vol: 0.05, cutoff: 4000, detune: 4 });
          tone(dir > 0 ? m + 12 : m - 12, t + 0.055, { type: "triangle", dur: 0.22, vol: 0.045, cutoff: 4800, detune: 2 });
        }),
      toggle() {
        muted = !muted;
        localStorage.setItem("cli-cracktro-mute", muted ? "1" : "0");
        if (!muted) this.step(1);
        return muted;
      },
      get muted() {
        return muted;
      }
    };
  })();

  // ---------- Slide Definitions ----------
  const slides = ({ h, letters, resetIndex }) => {
    const out = [];

    // 1. HERO SLIDE (#github-copilot-cli)
    {
      resetIndex();
      const marqueeItems = [
        "COPILOT CLI",
        "/RESEARCH",
        "/PLAN",
        "/FLEET PARALLEL SUB-AGENTS",
        "/DELEGATE CLOUD PR",
        "/RUBBER-DUCK CRITIQUE",
        "/SANDBOX ENABLE",
        "/CONTEXT TOKEN WINDOW",
        "COPILOT APP",
        "DATA RESIDENCY",
        "HUMAN REVIEW"
      ];
      const trackHalf = () => marqueeItems.flatMap(t => [t, h("b", {}, "✦")]);
      const el = h(
        "section",
        { class: "slide" },
        h(
          "div",
          { class: "hero-bg", "aria-hidden": "true" },
          h("div", {}, "COPILOT CLI · PARALLEL AGENTS · WORKTREES · SANDBOXES · COPILOT CLI · "),
          h("div", {}, "/RESEARCH · /PLAN · /FLEET · /DELEGATE · /CONTEXT · /RUBBER-DUCK · ")
        ),
        h(
          "div",
          { class: "title-wrap" },
          h("div", { class: "hero-pill" }, h("i"), "EUI · Session 02"),
          h(
            "h1",
            { class: "title", "aria-label": "Building effective AI workflows with GitHub Copilot" },
            letters("Building effective", "l-grad"), " ",
            letters("AI workflows", "l-grad"), " ",
            letters("with GitHub Copilot", "l-out")
          ),
          h(
            "p",
            { class: "hero-sub" },
            "Presented by Gabriela Dobrescu and Come Redon"
          ),
          h(
            "div",
            { class: "hero-hints" },
            h("span", {}, h("kbd", {}, "→ / Space"), "Step & advance"),
            h("span", {}, h("kbd", {}, "G"), "Slide map & tours"),
            h("span", {}, h("kbd", {}, "N"), "Talkthrough notes"),
            h("span", {}, h("kbd", {}, "W"), "CLI workflow wizard"),
            h("span", {}, h("kbd", {}, "M"), "Synth audio")
          )
        ),
        h("div", { class: "marquee", "aria-hidden": "true" }, h("div", { class: "track" }, ...trackHalf(), ...trackHalf()))
      );
      out.push({
        id: "github-copilot-cli",
        group: "intro",
        el,
        notes: [
          "Welcome: Gabriela Dobrescu and Come Redon are presenting this EUI session on building effective AI workflows with GitHub Copilot.",
          "Roadmap: Start with GitHub data residency, then move from a bounded task in the CLI to parallel sessions in the Copilot app.",
          "Tip: Press Space or Right Arrow to step through interactive callouts on each slide, N to toggle these talkthrough cues, or W for the interactive CLI Workflow Builder."
        ].join("\n")
      });
    }

    // 1b. OPENING SINGLE SLIDE: GitHub with data residency (#github-data-residency)
    {
      const tpl = document.getElementById("slide-github-data-residency");
      if (tpl) {
        const el = tpl.content.firstElementChild.cloneNode(true);
        el.classList.add("app-slide");
        out.push({
          id: "github-data-residency",
          group: "residency",
          el,
          notes: [
            "Frame GHEC-DR as a data-at-rest and tenant-isolation choice: private *.ghe.com namespace with IdP-managed users, EU Data Boundary (Phase 1) on Azure Availability Zones (West EU, Sweden Central, North Europe, France Central) with paired-region BC/DR, SOC 1/2 Type II, and continuous updates.",
            "Distinguish in-region data (source code, repos, PRs, Issues, Discussions, Actions logs, BC/DR backups, direct user identifiers) from out-of-region data (pseudonymous telemetry, billing/plan admin, support tickets & logs).",
            "Be precise on Copilot: restricted telemetry (code snippets, filenames, PII, customization) stays at rest in-region while usage/performance metrics go out-of-region; EU inference requires enabling the separate Copilot residency policy.",
            "Mention migration via GitHub Enterprise Importer (~70s avg/repo from GHES, ADO, Bitbucket) or Expert Services, and confirm region, policy, and approved models before any EUI pilot."
          ].join("\n")
        });
      }
    }

    // 2. SLIDE 1 OF CORE DECK: What is the Copilot CLI? (#what-is-the-copilot-cli)
    {
      resetIndex();
      const ITEMS = [
        {
          num: "01",
          title: "A home of capable agents — not just terminal chat",
          desc: "Far beyond IDE chat in a shell: orchestrate specialized research, planning, implementation, and review agents natively.",
          mode: "AGENT HARNESS",
          ctxPct: "9%",
          term: [
            { cmd: '❯ copilot', out: 'Connected to repo · GitHub MCP tools ready (Issues, PRs, Actions) · Copilot Fusion ready' }
          ]
        },
        {
          num: "02",
          title: "End-to-end terminal & DevOps workflows",
          desc: "Research, plan, edit, test, and automate across interactive sessions, shell scripts, and CI/CD YAML pipelines.",
          mode: "PLAN MODE",
          ctxPct: "12%",
          term: [
            { cmd: '❯ /plan "Add OAuth PKCE login + integration tests"', out: 'Clarified scope → split into 3 independent workstreams (auth, callback UI, tests)' }
          ]
        },
        {
          num: "03",
          title: "Built to delegate to parallel sub-agents",
          desc: "Trigger parallel sub-agents with their own context windows so noisy intermediate output stays out of your main session.",
          mode: "FLEET ACTIVE",
          ctxPct: "14%",
          term: [
            { cmd: '❯ /fleet "Execute all 3 plan workstreams in parallel"', out: '⚡ Spawned 3 parallel sub-agents, each with its own context window' }
          ]
        },
        {
          num: "04",
          title: "Fast, customizable & safer with sandboxes",
          desc: "Tailor custom skills, MCP servers, local sandboxes, or delegate to cloud sandboxes when closing your laptop.",
          mode: "READY TO REVIEW",
          ctxPct: "16%",
          term: [
            { cmd: '✓ 3/3 sub-agents passed tests', out: 'Staged cleanly · Run /rubber-duck for cross-model critique or /delegate to open PR' }
          ]
        }
      ];

      let step = 0;
      const cards = ITEMS.map((it, idx) =>
        h(
          "div",
          {
            class: "what-card",
            onclick: () => {
              step = idx;
              sfx.pop(idx);
              sync();
            }
          },
          h("div", { class: "what-num" }, it.num),
          h("div", {}, h("h3", {}, it.title), h("p", {}, it.desc))
        )
      );

      const pills = ITEMS.map((it, idx) =>
        h(
          "button",
          {
            type: "button",
            class: "step-pill",
            onclick: () => {
              step = idx;
              sfx.pop(idx);
              sync();
            }
          },
          `Step ${it.num}`
        )
      );

      const modePill = h("span", { class: "term-mode-pill" }, "PLAN MODE");
      const ctxFill = h("div", { class: "ctx-mini-fill", style: { width: "14%" } });
      const ctxLabel = h("span", {}, "Main context: 14%");

      const termRows = [
        h(
          "div",
          { class: "t-line" },
          h("div", { class: "t-cmd" }, "❯ copilot"),
          h("div", { class: "t-mut" }, "GitHub MCP ready (Issues · PRs · Actions on demand) · Copilot Fusion ready")
        ),
        h(
          "div",
          { class: "t-line" },
          h("div", { class: "t-cmd" }, '❯ /plan "Build webhook retry queue + metrics + unit tests"'),
          h("div", { class: "t-mut" }, "Plan created: 3 tasks ready — approve, then run /fleet")
        ),
        h(
          "div",
          { class: "t-line" },
          h("div", { class: "t-cmd" }, "❯ /fleet"),
          h("div", { class: "t-purp" }, "├─ [sub-agent 1] retry-worker   ● running tests..."),
          h("div", { class: "t-purp" }, "├─ [sub-agent 2] prom-metrics   ✓ 14 passed"),
          h("div", { class: "t-purp" }, "└─ [sub-agent 3] docs-openapi   ✓ updated")
        ),
        h(
          "div",
          { class: "t-line" },
          h("div", { class: "t-ok" }, "✓ Ready to review — all 3 parallel workstreams converged cleanly"),
          h("div", { class: "t-mut" }, "Next: /rubber-duck for cross-model critique · /diff to inspect")
        )
      ];

      function sync() {
        cards.forEach((c, i) => c.classList.toggle("hot", i === step));
        pills.forEach((p, i) => p.classList.toggle("on", i === step));
        termRows.forEach((r, i) => {
          r.classList.toggle("vis", i <= step);
          r.classList.toggle("cur", i === step);
        });
        modePill.textContent = ITEMS[step].mode;
        ctxFill.style.width = ITEMS[step].ctxPct;
        ctxLabel.textContent = `Main context: ${ITEMS[step].ctxPct}`;
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#5fed83", "--head-lg": "#5fed83", "--pill-acc": "#5fed83" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "Meet GitHub Copilot CLI"),
              h("h2", {}, letters("What is the ", ""), letters("Copilot CLI?", "l-grad"))
            ),
            h("div", { class: "step-pill-bar" }, ...pills)
          ),
          h(
            "div",
            { class: "what-grid" },
            h(
              "div",
              { class: "what-left" },
              h("div", { class: "delegate-badge" }, "✦ Built to delegate, not just chat"),
              ...cards
            ),
            h(
              "div",
              { class: "term-shot" },
              h(
                "div",
                { class: "term-bar" },
                h("div", { class: "term-lights" }, h("i"), h("i"), h("i")),
                h("div", { class: "term-title" }, "~/code/demos/test — copilot"),
                modePill
              ),
              h(
                "div",
                { class: "term-body" },
                h(
                  "div",
                  {},
                  h(
                    "div",
                    { class: "term-banner" },
                    h(
                      "div",
                      { class: "term-banner-l" },
                      h("div", { class: "copilot-glyph" }, "⌘_"),
                      h(
                        "div",
                        {},
                        h("div", { style: { fontWeight: "700", color: "#f0f6fc" } }, "GitHub Copilot CLI · Agentic Harness"),
                        h("div", { class: "t-mut" }, "Interactive · Programmatic (-p) · Server / SDK")
                      )
                    ),
                    h("span", { class: "t-ok", style: { fontSize: "15px" } }, "● Sandbox Ready")
                  ),
                  h("div", { class: "term-stage" }, ...termRows)
                ),
                h(
                  "div",
                  { class: "term-foot" },
                  h("span", {}, "Shift+Tab cycle mode · /help commands"),
                  h("div", { class: "ctx-mini" }, ctxLabel, h("div", { class: "ctx-mini-bar" }, ctxFill))
                )
              )
            )
          )
        )
      );

      sync();
      out.push({
        id: "what-is-the-copilot-cli",
        group: "platform",
        el,
        enter(dir) {
          step = dir < 0 ? ITEMS.length - 1 : 0;
          sync();
        },
        onNext() {
          if (step < ITEMS.length - 1) {
            step++;
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (step > 0) {
            step--;
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: It is not just IDE Copilot Chat pasted into a terminal—think of it as a home full of feature-rich, capable agents living in your shell.",
          "Why: With the rise of terminal coding tools, developers told us they love working directly in a fast, scriptable, customizable CLI.",
          "Delegation: Unlike constant back-and-forth chat in VS Code, the CLI shines at spinning up parallel sub-agents with their own context windows, keeping noisy output out of the main session.",
          "DevOps: Supports end-to-end planning, research, coding, interactive sessions, and non-interactive DevOps scripting."
        ].join("\n")
      });
    }

    // 3. SLIDE 2 OF CORE DECK: What's in the box (#whats-in-the-box)
    {
      resetIndex();
      const CARDS = [
        {
          ico: "⚙",
          tag: "Core Harness",
          title: "One Copilot Harness",
          desc: "The same runtime behind Copilot CLI, the Copilot app, and—by default—VS Code: 14% fewer tokens and fewer errors vs. the deprecated Local harness.",
          chips: ["AGENTS.md", "Repo Instructions", "Copilot SDK"],
          bc: "#5fed83",
          tint: "rgba(63, 185, 80, 0.2)"
        },
        {
          ico: "✦",
          tag: "Models & Fusion",
          title: "20+ Frontier Models",
          desc: "Claude, GPT, and Gemini families—plus Copilot Fusion runtime orchestration—30% off Fusion model costs on paid plans through Dec 31, 2026.",
          chips: ["Copilot Fusion", "30% off thru Dec 31", "/model"],
          bc: "#79c0ff",
          tint: "rgba(88, 166, 255, 0.2)"
        },
        {
          ico: "🦆",
          tag: "Modes & Agents",
          title: "3 Modes & Specialized Agents",
          desc: "Cycle Interactive, Plan, and Autopilot modes (Shift+Tab), plus Research and cross-model Rubber Duck critique agents.",
          chips: ["Shift+Tab", "/research", "/rubber-duck"],
          bc: "#d2a8ff",
          tint: "rgba(163, 113, 247, 0.22)"
        },
        {
          ico: "⇄",
          tag: "Scale Out",
          title: "Parallel & Cloud Scale",
          desc: "Split work across parallel sub-agents with /fleet, isolate sessions with /new worktree, or hand off to Copilot cloud agent.",
          chips: ["/fleet", "Git Worktrees", "/delegate"],
          bc: "#5fed83",
          tint: "rgba(63, 185, 80, 0.2)"
        },
        {
          ico: "🔌",
          tag: "Extensibility",
          title: "MCP, Skills & Hooks",
          desc: "Ships with the GitHub MCP server built in, plus custom MCP servers, reusable agent skills, plugins, and hooks.",
          chips: ["/mcp", "/skills", "Custom Agents"],
          bc: "#79c0ff",
          tint: "rgba(88, 166, 255, 0.2)"
        },
        {
          ico: "🛡",
          tag: "Safety & Mobility",
          title: "Sandboxes & Remote Steer",
          desc: "Reduce risk with local or cloud sandboxes, and steer live local sessions from mobile or web with /remote on.",
          chips: ["/sandbox enable", "Cloud sandbox", "/remote on"],
          bc: "#e3b341",
          tint: "rgba(227, 179, 65, 0.2)"
        }
      ];

      let focus = 0; // 0..5 = cards, 6 = Ships with GitHub bar
      const cardEls = CARDS.map((c, idx) =>
        h(
          "div",
          {
            class: "bento-card",
            "--bc": c.bc,
            "--bg-tint": c.tint,
            onclick: () => {
              focus = idx;
              sfx.pop(idx);
              sync();
            }
          },
          h(
            "div",
            {},
            h("div", { class: "bento-top" }, h("div", { class: "bento-ico" }, c.ico), h("span", { class: "bento-tag" }, c.tag)),
            h("h3", {}, c.title),
            h("p", {}, c.desc)
          ),
          h("div", { class: "bento-chips" }, ...c.chips.map(ch => h("span", {}, ch)))
        )
      );

      const ghBar = h(
        "div",
        {
          class: "gh-bar",
          onclick: () => {
            focus = 6;
            sfx.pop(6);
            sync();
          }
        },
        h("div", { class: "gh-bar-l" }, "🐙 Ships with GitHub — built-in GitHub MCP access to repo context"),
        h(
          "div",
          { class: "gh-bar-pills" },
          h("span", {}, "Issues (Planning)"),
          h("span", {}, "Pull Requests & Diffs"),
          h("span", {}, "GitHub Actions & Logs")
        )
      );

      function sync() {
        cardEls.forEach((el, i) => el.classList.toggle("hot", focus === i));
        ghBar.classList.toggle("hot", focus === 6);
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#5fed83", "--head-lg": "#79c0ff" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "Out-of-the-Box Capabilities"),
              h("h2", {}, letters("What’s in ", ""), letters("the box", "l-grad"))
            ),
            h("div", { class: "lineage-pill" }, "One Copilot harness → ", h("b", {}, "CLI · App · VS Code"))
          ),
          h("div", { class: "box-bento" }, ...cardEls),
          ghBar
        )
      );

      sync();
      out.push({
        id: "whats-in-the-box",
        group: "platform",
        el,
        enter(dir) {
          focus = dir < 0 ? 6 : 0;
          sync();
        },
        onNext() {
          if (focus < 6) {
            focus++;
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (focus > 0) {
            focus--;
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: Highlight what ships out of the box—CLI-specific power like scaling parallel agents with Fleets, cloud delegation, and local sandboxes.",
          "Harness: The CLI runs the Copilot harness—the shared runtime now default in VS Code (the Local harness is deprecated, removed Feb 2027), with 14.2% fewer tokens per device and errors down from 5.3% to 1.9% in VS Code evals. Models: 20+ frontier models and Copilot Fusion (intelligent Single/Cascade/Critique model orchestration across Standard, High, and Max effort levels)—with a 30% discount on paid Copilot plans through December 31, 2026.",
          "Modes & Critique: Cycle Interactive, Plan, and Autopilot modes (Shift+Tab), and call out the Research agent plus the Rubber Duck agent that critiques work across model families.",
          "GitHub: Emphasize built-in GitHub MCP access to Issues, Pull Requests, and Actions—fetched on demand in your CLI session."
        ].join("\n")
      });
    }

    // 4. SLIDE 3 OF CORE DECK: Slash command cheat sheet (#slash-command-cheat-sheet)
    {
      resetIndex();
      const QUADS = [
        {
          title: "Plan, Review & Critique",
          color: "#5fed83",
          tint: "rgba(63, 185, 80, 0.18)",
          cmds: [
            {
              c: "/plan",
              short: "Structured implementation plan",
              desc: "Invokes the Planning Agent to clarify edge cases and break complex work into clean, parallelizable tasks before touching code.",
              sim: '❯ /plan "Refactor billing webhook retries"\n\n✓ Analyzed 18 files · Proposed 4 atomic steps:\n  1. Extract idempotency store\n  2. Add exponential backoff worker\n  3. Backfill contract tests\n  4. Update OpenAPI webhook docs'
            },
            {
              c: "/review",
              short: "Audit staged & branch changes",
              desc: "Runs high-signal code review on your local diff to catch logic bugs, regressions, and missing tests before pushing.",
              sim: "❯ /review\n\nScanning 6 modified files (+214 / -49)...\n✓ High-confidence check: 1 race condition flagged in retryQueue.ts:88\n✓ Suggested atomic lock guard before ack()"
            },
            {
              c: "/rubber-duck",
              short: "Cross-model family critique",
              desc: "Summons a different model family to independently challenge assumptions and critique the implementation from your primary model.",
              sim: '❯ /rubber-duck "Critique auth token refresh flow"\n\n🦆 Cross-model critique (alternate model family):\n• Edge case: concurrent 401s can trigger duplicate refresh calls\n• Fix: deduplicate in-flight refresh promise'
            },
            {
              c: "/diff",
              short: "Inspect live workspace diff",
              desc: "Renders clean, navigable diffs of the changes in your current directory.",
              sim: "❯ /diff\n\n src/webhooks/retry.ts   | 64 ++++++++++++++--\n test/retry.spec.ts      | 48 ++++++++++++\n 2 files changed, 106 insertions(+), 6 deletions(-)"
            }
          ]
        },
        {
          title: "Scale, Delegate & Schedule",
          color: "#79c0ff",
          tint: "rgba(88, 166, 255, 0.18)",
          cmds: [
            {
              c: "/fleet",
              short: "Fan out parallel sub-agents",
              desc: "Splits one task across parallel sub-agents inside your session—each with its own context window. Use /new worktree for filesystem isolation.",
              sim: '❯ /fleet "Implement API, CLI flags, and unit tests in parallel"\n\n⚡ Fleet launched (3 parallel sub-agents):\n  [1] api-routes     ✓ completed (11s)\n  [2] cli-flags      ✓ completed (9s)\n  [3] unit-tests     ● running vitest...'
            },
            {
              c: "/delegate",
              short: "Async handoff to GitHub Cloud",
              desc: "Hands your workstream to Copilot cloud agent on GitHub, which keeps working and opens a draft PR for your review while your laptop is closed.",
              sim: '❯ /delegate "Finish remaining migration tests and open draft PR"\n\n☁ Delegated to Copilot cloud agent\n→ Draft PR on branch copilot/webhook-retries · review requested\n→ Track anytime in Mission Control (safe to close laptop!)'
            },
            {
              c: "/remote on",
              short: "Steer session from web or mobile",
              desc: "Enable incoming connections in /environments, then /remote on to monitor local tasks and approve prompts from web or mobile. The CLI must stay running.",
              sim: "❯ /remote on\n\n📱 Remote control on\n→ End-to-end authenticated via GitHub\n→ Monitor progress & steer prompts from GitHub Mobile"
            },
            {
              c: "/every, /after",
              short: "Schedule runs (experimental)",
              desc: "Experimental: /every repeats a prompt, /after runs it once—both only fire while this CLI session is running.",
              sim: '❯ /every 30m "Check CI status on PR #412 and summarize failures"\n\n⏱ Scheduled session automation active (every 30m)'
            }
          ]
        },
        {
          title: "Models, Agents & Extensions",
          color: "#d2a8ff",
          tint: "rgba(163, 113, 247, 0.18)",
          cmds: [
            {
              c: "/model",
              short: "20+ models & Copilot Fusion",
              desc: "Swap live between Claude, GPT, Gemini, MAI, or Copilot Fusion runtime orchestration (30% off on paid plans through Dec 31).",
              sim: "❯ /model\n\n  ● Copilot Fusion · High (30% off thru Dec 31)\n    ↳ Orchestrates Single · Cascade · Critique patterns\n  ○ Fusion Standard / Max · Claude · GPT · Gemini"
            },
            {
              c: "/agent",
              short: "Select custom agents",
              desc: "Switch to repository- or user-defined custom agents. Built-ins like /research and /rubber-duck have their own commands.",
              sim: "❯ /agent\n\nCustom agents:\n  • api-reviewer    Team API conventions\n  • migration-pro   Safe DB migration playbook\n  • docs-writer     OpenAPI & README upkeep"
            },
            {
              c: "/skills",
              short: "Load reusable workflow skills",
              desc: "Manage modular domain instructions and repeatable engineering playbooks just like in your IDE.",
              sim: "❯ /skills\n\n✓ Active skills:\n  • github-actions-hardening\n  • migration-safety-checklist\n  • observability-kql"
            },
            {
              c: "/mcp",
              short: "Manage GitHub & custom MCP servers",
              desc: "Inspect and connect Model Context Protocol servers—GitHub MCP ships built-in alongside your custom tools.",
              sim: "❯ /mcp\n\nConnected MCP servers:\n  ● github (Issues, PRs, Actions, Code Search)\n  ● postgres-local (12 tools)\n  ● observability (8 tools)"
            }
          ]
        },
        {
          title: "Session, Permissions & Sandbox",
          color: "#e3b341",
          tint: "rgba(227, 179, 65, 0.18)",
          cmds: [
            {
              c: "/sandbox",
              short: "Configure & enable local sandbox",
              desc: "Restricts shell processes per policy (paths, network, credentials). File-tool enforcement is best-effort—it reduces blast radius, not all risk.",
              sim: "❯ /sandbox enable session\n\n🛡 Local sandbox enabled for this session\n• Shell commands run under the sandbox policy\n• Inspect grants anytime with /sandbox policy"
            },
            {
              c: "/yolo",
              short: "Allow all permissions",
              desc: "Alias of /permissions allow-all: approves all tools, paths & URLs. Prefer Assisted permissions; use with care, ideally sandboxed.",
              sim: "❯ /yolo\n\n⚡ All permissions allowed for this session\n• Managed policy & denials still apply\n• Change anytime with /permissions"
            },
            {
              c: "/fork",
              short: "Fork session (or into a worktree)",
              desc: "Copies your session history into a new session. Add worktree to also get an isolated Git checkout for an alternate approach.",
              sim: '❯ /fork worktree\n\n⑂ Forked session + new Git worktree created\n→ Experiment without touching your main checkout'
            },
            {
              c: "/cwd, /cd",
              short: "Inspect or switch working directory",
              desc: "Move across monorepo packages without starting a new session (skills & config are discovered per location).",
              sim: "❯ /cd packages/api-gateway\n\n✓ Working directory updated → packages/api-gateway"
            }
          ]
        }
      ];

      const CTX_ITEM = {
        c: "/context",
        desc: "Visualizes your live context window and token breakdown across system instructions, MCP tools, and conversation history—so you know when to delegate or compact.",
        sim: "❯ /context\n\nContext Window: 18.4k / 128k tokens (14.4% used)\n  █░░░░░░░░░░░░░░░\n  • System & Instructions :  5.1k (4.0%)\n  • MCP & Tool Schemas    :  6.4k (5.0%)\n  • Main Session History  :  6.9k (5.4%)\n  • Sub-agents (/fleet)   :  Own context windows (only results return)"
      };

      let stepQuad = 0; // 0..3 = quadrants, 4 = /context spotlight
      let selected = QUADS[0].cmds[0];

      const cpTitle = h("div", { class: "cp-cmd-title" }, selected.c);
      const cpDesc = h("div", { class: "cp-desc" }, selected.desc);
      const cpConsole = h("div", { class: "cp-console" }, selected.sim);

      const allBtns = [];
      const quadEls = QUADS.map((q, qi) => {
        const btns = q.cmds.map(cmd => {
          const b = h(
            "button",
            {
              type: "button",
              class: "cmd-btn",
              onclick: () => {
                stepQuad = qi;
                selected = cmd;
                sfx.pop(qi);
                sync();
              }
            },
            h("code", {}, cmd.c),
            h("span", {}, cmd.short)
          );
          allBtns.push({ el: b, cmd });
          return b;
        });
        return h(
          "div",
          { class: "cmd-quad", "--qc": q.color, "--qt": q.tint },
          h("div", { class: "cmd-qhead" }, h("span", {}, q.title), h("span", { style: { opacity: "0.6" } }, `0${qi + 1}`)),
          h("div", { class: "cmd-rows" }, ...btns)
        );
      });

      const ctxSpot = h(
        "div",
        {
          class: "ctx-spot",
          onclick: () => {
            stepQuad = 4;
            selected = CTX_ITEM;
            sfx.pop(4);
            sync();
          }
        },
        h("code", {}, "★ /context"),
        h("div", { class: "ctx-spot-text" }, "Live Context Window & Token Breakdown — keep main context lean by delegating to sub-agents"),
        h(
          "div",
          { class: "ctx-meter" },
          h("div", { class: "ctx-meter-track" }, h("div", { class: "ctx-seg-a" }), h("div", { class: "ctx-seg-b" }), h("div", { class: "ctx-seg-c" })),
          "18.4k / 128k (14%)"
        )
      );

      function sync() {
        quadEls.forEach((el, i) => el.classList.toggle("hot", stepQuad === i));
        ctxSpot.classList.toggle("hot", stepQuad === 4);
        allBtns.forEach(({ el, cmd }) => el.classList.toggle("sel", selected === cmd));
        cpTitle.textContent = selected.c;
        cpDesc.textContent = selected.desc;
        cpConsole.textContent = selected.sim;
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#79c0ff", "--head-lg": "#79c0ff" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "Interactive Command Reference · Click Any Command"),
              h("h2", {}, letters("Slash command ", ""), letters("cheat sheet", "l-grad"))
            ),
            h("div", { class: "lineage-pill" }, "Type ", h("b", {}, "/help"), " in CLI · Click any chip to preview")
          ),
          h(
            "div",
            { class: "cheat-layout" },
            h("div", { class: "cheat-matrix" }, ...quadEls),
            h(
              "div",
              { class: "cheat-preview" },
              h(
                "div",
                { class: "term-bar" },
                h("div", { class: "term-lights" }, h("i"), h("i"), h("i")),
                h("div", { class: "term-title" }, "Interactive Command Preview"),
                h("span", { class: "term-mode-pill", style: { color: "#79c0ff", borderColor: "rgba(121,192,255,0.4)", background: "rgba(56,139,253,0.16)" } }, "SLASH CMD")
              ),
              h("div", { class: "cp-body" }, h("div", {}, cpTitle, cpDesc), cpConsole)
            )
          ),
          ctxSpot
        )
      );

      sync();
      out.push({
        id: "slash-command-cheat-sheet",
        group: "commands",
        el,
        enter(dir) {
          stepQuad = dir < 0 ? 4 : 0;
          selected = stepQuad === 4 ? CTX_ITEM : QUADS[stepQuad].cmds[0];
          sync();
        },
        onNext() {
          if (stepQuad < 4) {
            stepQuad++;
            selected = stepQuad === 4 ? CTX_ITEM : QUADS[stepQuad].cmds[0];
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (stepQuad > 0) {
            stepQuad--;
            selected = QUADS[stepQuad].cmds[0];
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: This is not an exhaustive list, but nearly everything you configure in an IDE—skills, MCP servers, planning, code review, instructions—happens via slash commands here.",
          "Critique: Point out /plan, /review, and /rubber-duck in the first quadrant, and /fleet plus /delegate for scaling out.",
          "Context: Highlight the /context bar at the bottom—great teaser for the context window and token Q&A.",
          "Tip: Click any of the 17 slash commands on screen to show its simulated CLI output live."
        ].join("\n")
      });
    }

    // 5. SLIDE 4 OF CORE DECK: Many modes. Many use cases. (#many-modes-many-use-cases)
    {
      resetIndex();
      const MODES = [
        {
          badge: "★ TODAY'S DEMO",
          title: "Interactive",
          inv: "$ copilot",
          color: "#5fed83",
          tint: "rgba(63, 185, 80, 0.22)",
          bullets: [
            "Conversational TUI with live slash commands",
            "Plan, research, edit, test & critique in real time",
            "Spawn parallel /fleet sub-agents & steer live"
          ],
          metaTitle: "Interactive Terminal Session",
          metaDesc: "What you will see throughout today's live demo: rich multi-agent orchestration right inside your shell.",
          code: `$ copilot
❯ /research "How does rate limiting work across gateway & worker?"
✓ Synthesized 9 repo files + RFC docs (sub-agent completed in 6s)
❯ /plan "Add per-tenant burst buckets with Redis fallback"
✓ 3 tasks ready — press Enter or run /fleet to parallelize`
        },
        {
          badge: "AUTOMATION & CI/CD",
          title: "Headless",
          inv: '$ copilot -p "..."',
          color: "#79c0ff",
          tint: "rgba(88, 166, 255, 0.22)",
          bullets: [
            "Non-interactive single-command execution",
            "Drop straight into Bash scripts, cron & Unix pipes",
            "Embed inside any GitHub Actions YAML workflow"
          ],
          metaTitle: "Headless Scripting & CI/CD YAML",
          metaDesc: "Run the exact same agentic harness non-interactively inside automated DevOps pipelines and shell scripts.",
          code: `# .github/workflows/release-audit.yml
- name: Audit migration safety with Copilot CLI
  run: |
    copilot -p "Verify db/migrations/*.sql for lock risks and summarize" \\
      --model auto > migration-report.md`
        },
        {
          badge: "COPILOT SDK",
          title: "Server",
          inv: "$ copilot --headless --port 4321",
          color: "#d2a8ff",
          tint: "rgba(163, 113, 247, 0.24)",
          bullets: [
            "JSON-RPC control—SDK runs in-process by default",
            "Build custom AI apps & internal portals with Copilot SDK",
            "Reuse MCP tools, models & repo context programmatically"
          ],
          metaTitle: "Programmatic Copilot SDK Integration",
          metaDesc: "Embed Copilot CLI agents inside your own AI applications, bots, and developer platforms.",
          code: `import { CopilotClient } from "@microsoft/copilot-sdk";

const client = new CopilotClient({ mode: "coding-agent" });
const session = await client.createSession({ model: "auto" });
const res = await session.sendAndWait({ prompt: "Diagnose failing canary deploy #882" });`
        }
      ];

      let mStep = 0;
      const mCards = MODES.map((m, idx) =>
        h(
          "div",
          {
            class: "mode-card",
            "--mc": m.color,
            "--mt": m.tint,
            onclick: () => {
              mStep = idx;
              sfx.pop(idx);
              sync();
            }
          },
          h("div", { class: "mode-pill-row" }, h("span", { class: "mode-badge" }, m.badge), h("span", { style: { fontFamily: "var(--mono)", color: "#8b949e" } }, `0${idx + 1}`)),
          h("h3", {}, m.title),
          h("div", { class: "mode-inv" }, m.inv),
          h("ul", { class: "mode-list" }, ...m.bullets.map(b => h("li", {}, b)))
        )
      );

      const liveTitle = h("h4", {}, MODES[0].metaTitle);
      const liveDesc = h("p", {}, MODES[0].metaDesc);
      const liveCode = h("div", { class: "mode-live-code" }, MODES[0].code);

      function sync() {
        mCards.forEach((c, i) => c.classList.toggle("hot", i === mStep));
        liveTitle.textContent = MODES[mStep].metaTitle;
        liveTitle.style.color = MODES[mStep].color;
        liveDesc.textContent = MODES[mStep].metaDesc;
        liveCode.textContent = MODES[mStep].code;
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#79c0ff", "--head-lg": "#5fed83" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "One Harness · Three Execution Surfaces"),
              h("h2", {}, letters("Many modes. ", ""), letters("Many use cases.", "l-grad"))
            ),
            h("div", { class: "lineage-pill" }, "Click or press ", h("b", {}, "Space"), " to inspect each surface")
          ),
          h("div", { class: "modes-cols" }, ...mCards),
          h("div", { class: "mode-live" }, h("div", { class: "mode-live-meta" }, liveTitle, liveDesc), liveCode)
        )
      );

      sync();
      out.push({
        id: "many-modes-many-use-cases",
        group: "commands",
        el,
        enter(dir) {
          mStep = dir < 0 ? MODES.length - 1 : 0;
          sync();
        },
        onNext() {
          if (mStep < MODES.length - 1) {
            mStep++;
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (mStep > 0) {
            mStep--;
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: Beyond different agents, Copilot CLI gives you three distinct runtime modes.",
          "Interactive: Interactive mode ($ copilot) is where we will spend our live demo.",
          "Headless: Headless mode ($ copilot -p) lets you run Copilot inside shell scripts, cron jobs, or any CI/CD YAML file.",
          "Server / SDK: The Copilot SDK (now transitioning to the Microsoft Copilot SDK) embeds the runtime in-process by default; for backend services run copilot --headless --port 4321 and connect over the network. The older copilot --server flag is legacy."
        ].join("\n")
      });
    }

    // 6. SLIDE 5 OF CORE DECK: The Agentic Workflow (#the-agentic-workflow)
    {
      resetIndex();
      const STAGES = [
        {
          num: "01",
          cmd: "/research",
          title: "Explore",
          desc: "Deep-dive into your codebase architecture and run live web searches before writing a line of code.",
          term: "❯ /research\n• Indexed 42 repo modules\n• Verified upstream API docs\n• Summary returned cleanly",
          color: "#5fed83",
          tint: "rgba(63, 185, 80, 0.22)"
        },
        {
          num: "02",
          cmd: "/plan",
          title: "Architect",
          desc: "Use the Planning Agent to align on design decisions and split implementation into crisp, independent tasks.",
          term: "❯ /plan\n• Clarified 2 auth edge cases\n• Split into 3 testable tasks\n• Zero premature edits",
          color: "#79c0ff",
          tint: "rgba(88, 166, 255, 0.22)"
        },
        {
          num: "03",
          cmd: "/fleet",
          title: "Parallelize",
          desc: "Dispatch smaller sub-agents in parallel, each with its own context window, and monitor live via /tasks.",
          term: "❯ /fleet  (+ /tasks)\n├─ sub-agent A: API routes ✓\n├─ sub-agent B: UI & hooks ✓\n└─ sub-agent C: test suite ✓",
          color: "#56d4dd",
          tint: "rgba(86, 212, 221, 0.22)"
        },
        {
          num: "04",
          cmd: "/delegate",
          title: "Handoff",
          desc: "Need to close your laptop? Delegate execution to GitHub Cloud for async PR creation & Mission Control tracking.",
          term: "❯ /delegate\n☁ Handed off to Copilot cloud agent\n→ Opens draft PR #418 for your review\n→ Track in Mission Control",
          color: "#d2a8ff",
          tint: "rgba(163, 113, 247, 0.24)"
        }
      ];

      let wStep = 0;
      const wCards = STAGES.map((st, idx) =>
        h(
          "div",
          {
            class: "wf-card",
            "--wc": st.color,
            "--wt": st.tint,
            onclick: () => {
              wStep = idx;
              sfx.pop(idx);
              sync();
            }
          },
          h(
            "div",
            {},
            h("div", { class: "wf-step-top" }, h("span", { class: "wf-num" }, st.num), h("span", { class: "wf-cmd" }, st.cmd)),
            h("h3", {}, st.title),
            h("p", {}, st.desc)
          ),
          h("div", { class: "wf-mini-term" }, st.term)
        )
      );

      const wPills = STAGES.map((st, idx) =>
        h(
          "button",
          {
            type: "button",
            class: "step-pill",
            onclick: () => {
              wStep = idx;
              sfx.pop(idx);
              sync();
            }
          },
          `${st.num} ${st.cmd}`
        )
      );

      function sync() {
        wCards.forEach((c, i) => c.classList.toggle("hot", i === wStep));
        wPills.forEach((p, i) => p.classList.toggle("on", i === wStep));
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#d2a8ff", "--head-lg": "#d2a8ff", "--pill-acc": "#d2a8ff" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "Demo Blueprint · End-to-End Flow"),
              h("h2", {}, letters("The Agentic ", ""), letters("Workflow", "l-grad"))
            ),
            h("div", { class: "step-pill-bar" }, ...wPills)
          ),
          h("div", { class: "wf-stages" }, ...wCards),
          h(
            "div",
            { class: "wf-lanes" },
            h(
              "div",
              { class: "wf-lane local" },
              h("span", {}, "01–03 · LOCAL TERMINAL"),
              h("span", {}, "Interactive orchestration & parallel sub-agents")
            ),
            h(
              "div",
              { class: "wf-lane cloud" },
              h("span", {}, "04 · GITHUB CLOUD"),
              h("span", {}, "Close your laptop")
            )
          )
        )
      );

      sync();
      out.push({
        id: "the-agentic-workflow",
        group: "workflow",
        el,
        enter(dir) {
          wStep = dir < 0 ? STAGES.length - 1 : 0;
          sync();
        },
        onNext() {
          if (wStep < STAGES.length - 1) {
            wStep++;
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (wStep > 0) {
            wStep--;
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: This is the exact four-step workflow we will stick to in the live demo before writing implementation code.",
          "Research: Step 1 (/research) does an in-depth codebase dive plus web search.",
          "Plan: Step 2 (/plan) uses the planning agent to figure out how to split work into smaller tasks.",
          "Parallelize: Step 3 (/fleet) implements tasks in parallel with smaller sub-agents (each with its own context window), and Step 4 (/delegate) hands off to the cloud when you want to close your laptop."
        ].join("\n")
      });
    }

    // 7. BONUS TALKTHROUGH DEEP-DIVE: Context Window & Safe Sandboxes (#context-and-sandboxes)
    {
      resetIndex();
      let panelStep = 0; // 0 = Context & Tokens, 1 = Local & Cloud Sandboxes

      const leftPanel = h(
        "div",
        {
          class: "cs-panel",
          "--pc": "#5fed83",
          "--pt": "rgba(63, 185, 80, 0.22)",
          onclick: () => {
            panelStep = 0;
            sfx.pop(0);
            sync();
          }
        },
        h(
          "div",
          {},
          h(
            "div",
            { class: "cs-head" },
            h("h3", {}, "Context Window & Token Tips"),
            h("span", { class: "wf-cmd", style: { "--wc": "#5fed83" } }, "/context + Fusion")
          ),
          h("p", { style: { margin: "0", fontSize: "18.5px", color: "#9ca7b4" } }, "Why sub-agent delegation scales so cleanly in the CLI:")
        ),
        h(
          "div",
          { class: "cs-compare" },
          h(
            "div",
            { class: "cs-bar-card" },
            h(
              "div",
              { class: "cs-bar-top" },
              h("span", { style: { color: "#f85149" } }, "Illustrative: single-thread chat loop (all reads in one window)"),
              h("span", { style: { color: "#f85149" } }, "89% FULL")
            ),
            h("div", { class: "cs-meter" }, h("div", { style: { width: "89%", background: "linear-gradient(90deg,#d29922,#f85149)" } }))
          ),
          h(
            "div",
            { class: "cs-bar-card", style: { borderColor: "rgba(95,237,131,0.4)" } },
            h(
              "div",
              { class: "cs-bar-top" },
              h("span", { style: { color: "#5fed83" } }, "Illustrative: offloading to sub-agents (/research, /fleet)"),
              h("span", { style: { color: "#5fed83" } }, "16% LEAN")
            ),
            h(
              "div",
              { class: "cs-meter" },
              h("div", { style: { width: "4%", background: "#a371f7" } }),
              h("div", { style: { width: "5%", background: "#58a6ff" } }),
              h("div", { style: { width: "7%", background: "#3fb950" } })
            ),
            h(
              "div",
              { style: { marginTop: "9px", fontSize: "14.5px", fontFamily: "var(--mono)", color: "#8b949e" } },
              "illustrative split · purple: system · blue: MCP/tools · green: main chat · sub-agent work stays in their own windows"
            )
          )
        ),
        h(
          "div",
          { class: "cs-takeaway" },
          "💡 ",
          h("strong", { style: { color: "#5fed83" } }, "Token Strategy:"),
          " Check ",
          h("code", { style: { fontFamily: "var(--mono)", color: "#79c0ff" } }, "/context"),
          " anytime, offload noisy exploration to sub-agents, and use ",
          h("strong", { style: { color: "#f0f6fc" } }, "Copilot Fusion"),
          " for 30% off on paid plans through Dec 31, 2026. Use /compact and /usage to manage the rest."
        )
      );

      const rightPanel = h(
        "div",
        {
          class: "cs-panel",
          "--pc": "#79c0ff",
          "--pt": "rgba(88, 166, 255, 0.22)",
          onclick: () => {
            panelStep = 1;
            sfx.pop(2);
            sync();
          }
        },
        h(
          "div",
          {},
          h(
            "div",
            { class: "cs-head" },
            h("h3", {}, "Safer Agent Sandboxes"),
            h("span", { class: "wf-cmd", style: { "--wc": "#79c0ff" } }, "Local & Cloud")
          ),
          h("p", { style: { margin: "0", fontSize: "18.5px", color: "#9ca7b4" } }, "Give agents velocity while reducing risk to your machine and credentials:")
        ),
        h(
          "div",
          { class: "sbx-cards" },
          h(
            "div",
            { class: "sbx-box" },
            h("code", {}, "/sandbox enable"),
            h("h4", {}, "Local Sandbox"),
            h("p", {}, "Runs shell commands under an OS sandbox policy for paths, network & masked credentials. File-tool enforcement is best-effort—reduces blast radius before you loosen permissions.")
          ),
          h(
            "div",
            { class: "sbx-box" },
            h("code", {}, "/delegate"),
            h("h4", {}, "Cloud sandbox"),
            h("p", {}, "Copilot cloud agent works in an isolated environment that can run your configured build and test tools—no local CPU load, no direct access to local files.")
          )
        ),
        h(
          "div",
          { class: "cs-takeaway" },
          "🛡 ",
          h("strong", { style: { color: "#79c0ff" } }, "Best Practice:"),
          " Combine ",
          h("code", { style: { fontFamily: "var(--mono)", color: "#5fed83" } }, "/sandbox"),
          " + parallel sub-agents (",
          h("code", { style: { fontFamily: "var(--mono)", color: "#5fed83" } }, "/fleet"),
          ") locally, or ",
          h("code", { style: { fontFamily: "var(--mono)", color: "#d2a8ff" } }, "/delegate"),
          " to cloud sandboxes for untrusted or long-running tasks."
        )
      );

      function sync() {
        leftPanel.classList.toggle("hot", panelStep === 0);
        rightPanel.classList.toggle("hot", panelStep === 1);
      }

      const el = h(
        "section",
        { class: "slide", "--kicker-c": "#5fed83", "--head-lg": "#79c0ff" },
        h(
          "div",
          { class: "s-pad" },
          h(
            "div",
            { class: "s-top" },
            h(
              "div",
              { class: "s-head" },
              h("div", { class: "kicker" }, "Bonus Deep-Dive · Audience Q&A Favorites"),
              h("h2", {}, letters("Context & ", ""), letters("Sandboxes", "l-grad"))
            ),
            h("div", { class: "lineage-pill" }, "Keep tokens lean · Keep execution contained")
          ),
          h("div", { class: "cs-grid" }, leftPanel, rightPanel)
        )
      );

      sync();
      out.push({
        id: "context-and-sandboxes",
        group: "workflow",
        el,
        enter(dir) {
          panelStep = dir < 0 ? 1 : 0;
          sync();
        },
        onNext() {
          if (panelStep < 1) {
            panelStep++;
            sync();
            return true;
          }
          return false;
        },
        onPrev() {
          if (panelStep > 0) {
            panelStep--;
            sync();
            return true;
          }
          return false;
        },
        notes: [
          "Talkthrough: Earlier today we got tons of questions about context windows, token usage, and running agents safely.",
          "Tokens: Show how /context breaks down system, MCP tools, and chat history—and why delegating noisy file searches to sub-agents prevents context bloat.",
          "Sandboxes: Contrast local /sandbox (policy-based boundaries that reduce blast radius; prefer Assisted permissions over /yolo) with cloud sandboxes via /delegate."
        ].join("\n")
      });
    }

    // 8. FINALE SLIDE: Let's jump into the demo (#lets-jump-into-the-demo)
    {
      resetIndex();
      const el = h(
        "section",
        { class: "slide" },
        h(
          "div",
          { class: "fin-wrap" },
          h(
            "div",
            { class: "fin-left" },
            h("div", { class: "hero-pill" }, h("i"), "That Being Said · Terminal Time"),
            h(
              "h2",
              {},
              letters("Let’s jump into", "l-grad"),
              letters("the demo.", "l-out")
            ),
            h(
              "p",
              {},
              "Watch agents and sub-agents research, architect a plan, fan out across parallel sub-agents, and hand off to the cloud—live in ",
              h("code", { style: { fontFamily: "var(--mono)", color: "#5fed83" } }, "$ copilot"),
              "."
            ),
            h(
              "div",
              { class: "fin-btns" },
              h(
                "button",
                {
                  type: "button",
                  class: "fin-btn pri",
                  onclick: () => window.CopilotCliWizard?.open({ sound: sfx })
                },
                "❯_ Open CLI Workflow Wizard (W)"
              ),
              h(
                "a",
                {
                  class: "fin-btn",
                  href: "#github-copilot-app"
                },
                "Continue to the Copilot app →"
              )
            )
          ),
          h(
            "div",
            { class: "term-shot" },
            h(
              "div",
              { class: "term-bar" },
              h("div", { class: "term-lights" }, h("i"), h("i"), h("i")),
              h("div", { class: "term-title" }, "live-demo-runbook — copilot"),
              h("span", { class: "term-mode-pill" }, "INTERACTIVE")
            ),
            h(
              "div",
              { class: "term-body" },
              h(
                "div",
                {},
                h("div", { class: "t-cmd", style: { fontSize: "21px", marginBottom: "12px" } }, "$ copilot"),
                h(
                  "div",
                  { class: "fin-checklist" },
                  h("div", { class: "fin-step" }, h("b", {}, "01"), h("code", {}, "/research"), h("span", {}, "Deep-dive repo + live web docs")),
                  h("div", { class: "fin-step" }, h("b", {}, "02"), h("code", {}, "/plan"), h("span", {}, "Split feature into parallel tasks")),
                  h("div", { class: "fin-step" }, h("b", {}, "03"), h("code", {}, "/fleet"), h("span", {}, "Spawn parallel sub-agents locally")),
                  h("div", { class: "fin-step" }, h("b", {}, "04"), h("code", {}, "/rubber-duck"), h("span", {}, "Cross-model critique + /sandbox")),
                  h("div", { class: "fin-step" }, h("b", {}, "05"), h("code", {}, "/delegate"), h("span", {}, "Async cloud PR + check /context"))
                )
              ),
              h(
                "div",
                { class: "term-foot" },
                h("span", {}, "Press G for Slide Map · N for Speaker Notes"),
                h("span", { class: "t-ok" }, "● Ready")
              )
            )
          )
        )
      );

      out.push({
        id: "lets-jump-into-the-demo",
        group: "finale",
        el,
        notes: [
          "Transition: That being said, let's switch over to our terminal and run the live demo!",
          "Demo: Start in interactive mode ($ copilot), run /research, build a /plan, kick off parallel sub-agents with /fleet, inspect /context, and show /delegate.",
          "Handoff: For the combined EUI run, use this checklist as a preview. Advance to the app chapter and save the live work for the connected demo."
        ].join("\n")
      });
    }

    return [...out, ...window.createCopilotAppSlides()];
  };

  window.sfx = sfx;

  window.CracktroDeck.create({
    width: W,
    height: H,
    css,
    slides,
    themes: THEME,
    bands: BANDS,
    solo: SOLO,
    tours: TOURS,
    sound: sfx,
    captions: window.CracktroCaptions,
    wizard: window.CopilotCliWizard
  });
})();
