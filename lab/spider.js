// Spider CTA experiment. A small character sits on the Book a call button, watches your cursor,
// shoots a web at it, pulls it toward the button, and falls over if you yank free.
// The real link is untouched: it is still the same <a>, same hit area, same booking modal.
(() => {
  const RIG = {"idle":{"w":280,"h":420,"lenses":[[[30.3,99.8],[36.3,97.1],[44.2,95.4],[52.2,95.1],[59.1,95.9],[72.0,99.8],[79.5,103.8],[87.7,110.0],[94.9,117.5],[101.6,126.9],[106.3,135.6],[110.0,144.6],[113.0,154.2],[114.5,163.2],[113.0,166.7],[109.8,170.9],[102.8,177.3],[93.9,182.6],[86.4,185.3],[76.5,187.0],[68.1,187.0],[58.1,185.0],[50.2,181.6],[42.2,175.8],[36.5,169.6],[32.0,162.9],[28.1,154.2],[24.6,140.6],[23.8,133.4],[24.3,119.2],[27.1,106.3]],[[249.1,97.6],[252.1,103.6],[254.8,116.5],[255.3,133.9],[254.6,140.6],[252.3,150.8],[248.9,160.2],[243.4,169.4],[236.9,176.3],[229.2,181.6],[221.5,184.5],[213.4,186.0],[205.4,186.0],[195.7,184.3],[185.0,180.3],[177.1,175.4],[170.4,169.1],[167.7,165.4],[166.4,161.2],[168.4,151.3],[171.1,142.8],[179.8,124.9],[186.3,116.0],[193.5,108.5],[206.4,99.6],[221.1,94.4],[228.5,93.4],[236.9,93.6],[243.2,94.9]]]},"aim":{"w":374,"h":420,"lenses":[[[146.2,86.2],[149.3,85.7],[154.4,86.9],[162.8,90.1],[171.0,94.2],[185.7,104.5],[196.8,115.8],[205.7,128.6],[210.2,137.3],[214.8,148.3],[218.9,163.0],[218.9,166.2],[215.5,170.0],[207.6,175.3],[199.4,178.7],[188.3,180.6],[177.0,180.1],[166.2,177.5],[156.8,173.2],[149.1,167.6],[143.5,161.8],[139.0,155.1],[135.3,146.7],[132.9,136.1],[132.5,125.7],[133.4,115.8],[136.5,103.6],[142.3,90.8]],[[353.8,134.4],[354.3,145.0],[353.5,151.5],[351.4,161.6],[347.8,171.9],[342.2,182.5],[332.3,197.0],[323.2,203.0],[316.2,205.7],[302.5,205.2],[294.8,203.7],[289.5,201.8],[280.8,196.8],[276.2,192.7],[271.2,186.2],[267.3,177.5],[268.8,173.4],[282.5,158.7],[290.7,151.7],[299.6,145.5],[313.8,138.0],[328.2,133.4],[337.9,132.0],[344.4,132.0],[350.2,132.7]]]},"pull":{"w":256,"h":420,"lenses":[[[8.1,124.8],[9.3,124.8],[21.1,131.2],[63.4,158.0],[63.4,163.7],[60.5,173.3],[56.3,180.1],[50.9,185.5],[44.0,188.7],[35.9,188.5],[28.0,184.3],[20.9,176.7],[15.5,167.4],[10.3,153.1],[7.9,137.9]],[[191.2,106.2],[193.7,114.5],[194.6,124.6],[194.1,134.4],[192.4,143.5],[189.7,151.1],[185.1,159.5],[178.7,166.6],[172.0,171.5],[164.4,175.2],[153.6,178.2],[146.0,178.9],[135.7,178.2],[126.1,175.7],[118.2,172.0],[112.6,168.1],[105.9,160.7],[104.0,156.3],[104.2,153.4],[140.6,126.6],[157.3,116.7],[169.6,110.8],[186.5,104.9],[189.7,104.7]]]},"strain":{"w":322,"h":420,"lenses":[[[98.6,68.3],[114.5,127.9],[108.0,139.7],[94.7,156.7],[93.6,156.7],[90.7,153.5],[88.4,144.6],[87.6,137.0],[91.8,85.3],[97.5,68.3]],[[237.2,105.1],[237.5,110.4],[236.2,119.3],[233.3,128.7],[229.6,136.5],[225.7,142.5],[220.2,148.5],[215.0,152.5],[207.6,156.1],[196.4,158.7],[184.9,158.5],[174.4,156.1],[167.6,153.5],[159.3,148.8],[148.5,138.6],[147.2,130.8],[149.1,128.9],[166.3,119.8],[179.9,114.0],[195.9,108.8],[212.4,105.1],[226.7,103.6],[234.3,103.6],[236.4,104.1]]]},"fall":{"w":388,"h":420,"lenses":[[[233.9,246.8],[245.8,252.3],[250.7,261.9],[253.2,274.4],[253.5,286.3],[250.3,303.7],[243.3,319.1],[231.0,333.6],[215.9,343.5],[207.3,346.7],[202.4,346.7],[193.5,340.9],[185.1,332.9],[178.7,324.2],[174.8,316.8],[170.6,301.1],[171.0,289.2],[173.2,279.6],[177.4,270.6],[182.8,262.9],[189.9,256.1],[196.7,251.6],[203.4,248.4],[214.7,245.5],[224.9,245.2]],[[295.6,199.2],[298.2,196.7],[303.7,193.8],[308.2,192.8],[314.3,193.1],[327.5,197.9],[341.3,207.6],[352.8,219.5],[362.5,233.6],[369.9,251.3],[371.2,256.4],[370.5,263.2],[364.1,265.8],[357.0,265.8],[345.1,262.9],[329.1,255.1],[308.8,240.7],[294.7,227.2],[291.5,221.1],[291.5,208.2]]]},"cheer":{"w":326,"h":420,"lenses":[[[102.2,63.9],[110.0,64.5],[117.1,66.8],[123.9,71.0],[128.9,75.7],[133.9,82.5],[137.8,90.7],[140.2,98.3],[142.0,109.0],[142.0,128.4],[141.2,133.6],[139.7,136.8],[134.1,142.3],[127.3,147.0],[121.3,149.9],[110.8,152.5],[103.5,152.5],[98.3,151.4],[91.4,148.6],[87.2,145.4],[83.3,141.0],[79.9,134.9],[76.5,121.3],[76.2,110.8],[77.6,99.8],[79.7,91.2],[83.6,80.4],[87.8,72.3],[91.7,67.3],[96.7,65.0]],[[285.3,105.6],[286.9,110.8],[286.6,124.5],[284.0,138.1],[280.6,147.8],[275.9,156.9],[270.4,164.5],[263.8,170.8],[256.2,175.5],[250.0,177.9],[242.6,179.2],[230.6,178.7],[219.6,175.8],[209.9,171.1],[201.7,165.1],[194.7,157.5],[189.7,149.1],[188.6,143.3],[190.0,139.1],[194.7,129.2],[199.9,121.0],[205.4,114.2],[212.8,107.2],[220.1,101.9],[227.7,98.0],[242.1,94.1],[257.6,94.1],[272.8,98.0],[280.6,101.9]]]}};
  // per pose: the point that sits on the button (seat), the hand the web leaves from, and which way the art faces (-1 = left)
  const POSE = {
    idle:   { seat: [140, 338], hand: [52, 318], face: -1, neck: [140, 252] },
    aim:    { seat: [215, 348], hand: [62, 214], face: -1 },
    pull:   { seat: [135, 412], hand: [52, 266], face: -1 },
    strain: { seat: [62, 410],  hand: [58, 236], face: -1 },
    fall:   { seat: [250, 405], hand: [40, 210], face: -1 },
    cheer:  { seat: [205, 410], hand: [40, 140], face: -1 },
  };
  const S = 0.3;                       // sprite scale: 420 art px -> 126 css px
  const LEG_Y = 350;                   // idle art: where the shins start (the knees sit on the ledge)
  const ESC = 480;                     // how much dragging away (px) it takes to break free
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // mouse or touch? Checked live, so turning on a phone preview (or back off) switches him over without a reload
  const fineMQ = matchMedia('(hover:hover) and (pointer:fine)'); let fine = fineMQ.matches;
  const wrap = document.getElementById('ctaWrap'), btn = document.getElementById('bookBtn'), foot = document.querySelector('.site-foot');
  if (!wrap || !btn || !foot) return;
  const stage = wrap.closest('.ask') || wrap.parentElement;     // what the "camera" zooms into

  // ---------- sound: everything is synthesised, nothing to download. Quiet by design. ----------
  const SND = (() => {
    // sound effects (made with ElevenLabs), trimmed so each one starts right on its hit.
    // The fibre pops are synthesised: short, dry ticks. The picker page (lab/sounds.html) can swap takes.
    const A = window.AudioContext || window.webkitAudioContext;
    const DEF = { sense: 4, hover: 3, click: 2, uh: 2, boom: 2, effort: 3, strain: 2, thwip: 1, splat: 2, creak: 1, snap: 1 };
    const VOL = { sense: .32, hover: .3, click: .32, uh: .17, boom: .36, effort: .2, strain: .2, thwip: .42, splat: .3, creak: .3, snap: .42 };
    let picks = {}; try { picks = JSON.parse(localStorage.getItem('sp-sfx2') || '{}'); } catch (e) {}
    if (picks.sense < 4) delete picks.sense;   // the sense sound was remade from the clip; older picks don't apply
    let ac = null, out = null, an = null, cr = null, noise = null, st = null, stReady = 0;
    const buf = {};
    let on = true; try { on = localStorage.getItem('sp-sound') !== 'off'; } catch (e) {}
    function init() {      // the context can be made (silent) before any click, so sounds are loaded and ready
      if (ac || !A) return;
      ac = new A(); out = ac.createGain(); out.gain.value = .5;
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; out.connect(comp); comp.connect(ac.destination);
      an = ac.createAnalyser(); an.fftSize = 1024; comp.connect(an);
      noise = ac.createBuffer(1, ac.sampleRate * .05, ac.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      // load one at a time and retry, so a busy browser never drops a sound
      (async () => {
        for (const n in DEF) for (let tries = 0; tries < 3 && !buf[n]; tries++) {
          try { const a = await (await fetch(`lab/sfx/v2/${n}-${picks[n] || DEF[n]}.mp3`)).arrayBuffer(); buf[n] = await ac.decodeAudioData(a); }
          catch (e) { await new Promise(r => setTimeout(r, 300)); }
        }
      })();
    }
    // browsers only allow sound after a click or key press on the page
    // iPhone parks the sound as 'interrupted' after a call, another app's audio or switching apps, so wake it from any state but running
    const unlock = () => { if (!on) return; init(); if (ac && ac.state !== 'running' && ac.state !== 'closed') ac.resume().catch(() => {}); };
    for (const ev of ['pointerdown', 'pointerup', 'click', 'keydown', 'touchend']) addEventListener(ev, unlock, { capture: true, passive: true });
    addEventListener('pageshow', unlock); document.addEventListener('visibilitychange', () => { if (!document.hidden) unlock(); });
    if (on) { init(); unlock(); }   // starts straight away if the browser already allows it on this page
    const live = () => on && ac && ac.state === 'running';
    function play(n, { gain = 1, rate = 1, delay = 0 } = {}) {
      if (!live() || !buf[n]) return;
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = buf[n]; s.playbackRate.value = rate; g.gain.value = VOL[n] * gain;
      s.connect(g); g.connect(out); s.start(ac.currentTime + delay);
    }
    const api = {
      oh() { play('sense'); },                       // spidey sense: a soft "dun" with a tingle
      hee() { play('hover'); },                      // reached the button: small warm pop
      grunt() {},
      effort() { play('effort'); },                  // one small cute "nngh" as he yanks you onto the button
      // a long cute "eeeehh" while you stretch the web away from him; follows how hard you pull, cut off when it ends
      strain(u) {
        if (!live() || !buf.strain) return;
        const t = ac.currentTime;
        if (st) {
          if (u < .25) { const s0 = st; s0.g.gain.cancelScheduledValues(t); s0.g.gain.setTargetAtTime(0, t, .04); s0.s.stop(t + .2); st = null; stReady = t + .5; }
          else st.g.gain.setTargetAtTime(VOL.strain * (.55 + .45 * Math.min(1, u)), t, .1);
          return;
        }
        if (u > .42 && t > stReady) {
          const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.strain;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOL.strain * (.55 + .45 * Math.min(1, u)), t + .08);
          s.connect(g); g.connect(out); s.start(t); const me = { s, g }; st = me;
          s.onended = () => { if (st === me) st = null; };
          stReady = t + buf.strain.duration + .7;   // a short breath before he strains again
        }
      },
      whoa() { play('uh'); play('boom', { delay: .4 }); },   // web breaks: a small soft "uh", then a soft boom as he lands
      yay() { play('click'); },                      // clicked the button
      thwip(r) { play('thwip', { rate: r || .97 + Math.random() * .06, gain: r ? .7 : 1 }); },
      splat() { play('splat'); },
      snap() { play('snap'); },
      chime(d = 0) { play('hover', { delay: d, gain: .7 }); },
      // one fibre giving way: a tiny dry tick, slightly different each time
      tick() {
        if (!live()) return;
        const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = noise; s.playbackRate.value = .8 + Math.random() * .5;
        f.type = 'bandpass'; f.frequency.value = 2600 + Math.random() * 2200; f.Q.value = 3;
        g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .045);
        s.connect(f); f.connect(g); g.connect(out); s.start(t);
        const o = ac.createOscillator(), og = ac.createGain();
        o.frequency.setValueAtTime(1900 + Math.random() * 900, t); o.frequency.exponentialRampToValueAtTime(900, t + .04);
        og.gain.setValueAtTime(.12, t); og.gain.exponentialRampToValueAtTime(.001, t + .05);
        o.connect(og); og.connect(out); o.start(t); o.stop(t + .06);
      },
      // the web stretching: a looped creak that gets louder and tighter as you pull harder
      creak(u) {
        if (!live() || !buf.creak) { if (cr) cr.g.gain.setTargetAtTime(0, ac.currentTime, .05); return; }
        if (!cr && u <= .2) return;
        if (!cr) {
          const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.creak; s.loop = true;
          s.loopStart = .2; s.loopEnd = Math.max(.6, buf.creak.duration - .2); g.gain.value = 0;
          s.connect(g); g.connect(out); s.start(); cr = { s, g };
        }
        const t = ac.currentTime, k = Math.max(0, Math.min(1, (u - .2) / .8));
        cr.g.gain.setTargetAtTime(VOL.creak * k, t, .08); cr.s.playbackRate.setTargetAtTime(.85 + .35 * k, t, .08);
      },
      loaded() { return Object.keys(buf); },
      get on() { return on; },
      get state() { return ac ? ac.state : 'none'; },
      level() { if (!an) return 0; const b = new Float32Array(an.fftSize); an.getFloatTimeDomainData(b); return Math.max(...b.map(Math.abs)); },
      toggle() { on = !on; try { localStorage.setItem('sp-sound', on ? 'on' : 'off'); } catch (e) {} if (on) unlock(); else api.creak(0); return on; },
    };
    return api;
  })();
  window.__snd = SND;

  // ---------- DOM ----------
  const sp = document.createElement('div'); sp.className = 'sp'; sp.setAttribute('aria-hidden', 'true');
  const rigEl = document.createElement('div'); rigEl.className = 'sp-rig'; sp.appendChild(rigEl);
  const NS = 'http://www.w3.org/2000/svg';
  const layers = {}, lids = {};
  const eyesSvg = (k, happy) => {
    const r = RIG[k], svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${r.w} ${r.h}`); svg.setAttribute('class', 'sp-eyes');
    const defs = document.createElementNS(NS, 'defs'); svg.appendChild(defs);
    lids[k] = r.lenses.map((pts, i) => {
      const id = `spl-${k}-${i}`, cp = document.createElementNS(NS, 'clipPath'); cp.id = id;
      const poly = document.createElementNS(NS, 'polygon'); poly.setAttribute('points', pts.map(p => p.join(',')).join(' '));
      cp.appendChild(poly); defs.appendChild(cp);
      const g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`);
      const top = document.createElementNS(NS, 'path'), bot = document.createElementNS(NS, 'path');
      top.setAttribute('class', 'sp-lid'); bot.setAttribute('class', 'sp-lid');
      g.append(top, bot); svg.appendChild(g);
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const l = { top, bot, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
      if (happy) {   // the happy ^ ^ eyes, cut from the generated celebrating render
        const W = l.x1 - l.x0, w = W * .66, h = w * 114 / 201, img = document.createElementNS(NS, 'image');
        img.setAttribute('href', 'lab/happy-eye.png'); img.setAttribute('width', w); img.setAttribute('height', h);
        img.setAttribute('x', -w / 2); img.setAttribute('y', -h / 2);
        const hg = document.createElementNS(NS, 'g'); hg.setAttribute('clip-path', `url(#${id})`);
        const inner = document.createElementNS(NS, 'g'); inner.style.opacity = 0; inner.appendChild(img); hg.appendChild(inner); svg.appendChild(hg);
        l.happy = inner; l.hc = [(l.x0 + l.x1) / 2, (l.y0 + l.y1) / 2 + (l.y1 - l.y0) * .03]; l.rot = i === 0 ? 7 : -7;
      }
      return l;
    });
    // the left lens's inner side is to its right, and the other way round
    const L = lids[k]; if (L.length === 2) { L[0].inner = 1; L[1].inner = -1; } else L.forEach(l => l.inner = 1);
    return svg;
  };
  for (const k of Object.keys(POSE)) {
    const r = RIG[k], p = POSE[k], el = document.createElement('div');
    el.className = 'sp-pose'; el.dataset.p = k;
    Object.assign(el.style, { left: -p.seat[0] * S + 'px', top: -p.seat[1] * S + 'px', width: r.w * S + 'px', height: r.h * S + 'px' });
    const src = `lab/${k}.webp?v=3`;
    if (k === 'idle') {   // the idle art is split at the neck so the head can follow you on its own
      const body = new Image(); body.src = src; body.className = 'sp-body'; body.alt = '';
      const head = document.createElement('div'); head.className = 'sp-head';
      head.style.transformOrigin = `${p.neck[0] * S}px ${p.neck[1] * S}px`;
      const hi = new Image(); hi.src = src; hi.alt = '';
      head.append(hi, eyesSvg(k, true)); el.append(body, head); el._head = head;
      {   // phones: the shins are cut out so they can swing over the ledge, one forward while the other goes back
        el._legs = [[105, 0], [175, 1]].map(([kx, side]) => {
          const leg = document.createElement('div'); leg.className = 'sp-leg';
          leg.style.transformOrigin = `${kx * S}px ${LEG_Y * S}px`;
          const li = new Image(); li.src = src; li.alt = '';
          li.style.clipPath = side ? `inset(${LEG_Y * S - 2}px 0 0 ${140 * S}px)` : `inset(${LEG_Y * S - 2}px ${(r.w - 140) * S}px 0 0)`;
          leg.appendChild(li); el.insertBefore(leg, head); return leg;
        });
      }
    } else {
      const im = new Image(); im.src = src; im.alt = ''; el.append(im, eyesSvg(k));
    }
    rigEl.appendChild(el); layers[k] = el;
  }
  // browsers keep sound off until the first click on the page; on a computer, tell people once he wakes up
  const hear = document.createElement('span'); hear.className = 'sp-hear'; hear.setAttribute('aria-hidden', 'true');
  hear.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>Click anywhere to hear him';
  wrap.appendChild(hear);
  wrap.appendChild(sp); wrap.classList.add('sp-on'); sp.classList.toggle('sp-touch', !fine);
  const cvs = document.createElement('canvas'); cvs.className = 'sp-web'; cvs.setAttribute('aria-hidden', 'true');
  const vig = document.createElement('div'); vig.className = 'sp-vig'; vig.setAttribute('aria-hidden', 'true');
  foot.append(vig, cvs);
  const g = cvs.getContext('2d');
  // sound switch: on by default, a small icon next to the social links in the footer
  const socials = foot.querySelector('.socials');
  let sndBtn = null;
  if (!reduce && socials) {
    const sb = sndBtn = document.createElement('button'); sb.type = 'button'; sb.className = 'sp-snd';
    const paint = () => {
      sb.setAttribute('aria-pressed', SND.on); sb.setAttribute('aria-label', SND.on ? 'Sound on' : 'Sound off'); sb.title = SND.on ? 'Sound on' : 'Sound off';
      sb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/>${SND.on ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
    };
    // if sound is on but the browser is still holding it back, a click here just lets it play (it never turns it off)
    let lockedAtPress = false;
    const note = () => { lockedAtPress = SND.on && SND.state !== 'running'; };
    sb.addEventListener('pointerdown', note); sb.addEventListener('keydown', note);
    paint(); sb.addEventListener('click', () => {
      if (lockedAtPress) { lockedAtPress = false; SND.chime(.08); sb.classList.remove('sp-snd-hint'); return; }
      SND.toggle(); paint(); if (SND.on) SND.chime(.05);
    });
    socials.appendChild(sb);
  }

  // ---------- state ----------
  let pose = 'idle', state = 'idle', stateT = 0, time = 0, last = 0, raf = 0, inView = false;
  let mx = null, my = null, pmx = 0, pmy = 0, speed = 0, vxm = 0, vym = 0;      // real cursor (footer coords)
  let offX = 0, offY = 0, grip = 0;                                             // the drawn cursor's pull offset
  let dir = -1, lean = 0, leanV = 0, slide = 0, hopY = 0, hopV = 0, pop = 1, popV = 0, headA = 0, headY = 0;
  let eye = { t: 0, b: 0, sl: 0 }, eyeGoal = { t: 0, b: 0, sl: 0 }, blink = 0, nextBlink = 2, nextFidget = 6;
  let lookX = 0, lookY = 0, nextLook = 0, cooldown = 0, rest = 0, tension = 0, effort = 0, wheelPush = 0, shootP = 0;
  let drift = null, reelT = 0, reelFrom = null, pin = null, said = false, caught = false, rope = null, frags = [], splat = 0, splay = 0, corner = 0, cornerT = 0, cheerT = 0;
  let legT = 0, legAmp = 1, peek = 0, nextPeek = 0, lastSense = -99, happyK = 0, happyV = 0, sense = 0, sensePulse = 0, gruntT = 0, dust = [], dustAcc = 0;
  let zoom = 0, zoomV = 0, shake = 0, morph = 0, morphV = 0, styled = false;
  let FW = 0, FH = 0, dpr = 1, inked = true;

  const ease = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const set = (s) => { state = s; stateT = 0; };
  const setPose = (k) => {
    if (k === pose) return;
    layers[pose].classList.remove('on'); layers[k].classList.add('on'); pose = k;
    popV -= .9;   // a little squash on every pose change: anticipation and follow-through
  };
  layers.idle.classList.add('on');

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); FW = foot.clientWidth; FH = foot.clientHeight;
    cvs.width = FW * dpr; cvs.height = FH * dpr;
  }
  addEventListener('resize', size); size();

  // where things are, in footer coordinates (these include the camera zoom)
  function geo() {
    const f = foot.getBoundingClientRect(), b = btn.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    const Z = b.width / (btn.offsetWidth || b.width);
    const seat = { x: w.left - f.left + b.width * .74, y: b.top - f.top };
    return { f, Z, seat, btn: { l: b.left - f.left, t: b.top - f.top, r: b.right - f.left, b: b.bottom - f.top, w: b.width, h: b.height } };
  }
  // a point of the sprite (art px), with the current flip, lean, hop and zoom applied
  function artAt(G, ax, ay) {
    const p = POSE[pose], fx = (p.face === dir ? 1 : -1), Z = G.Z;
    const x = (ax - p.seat[0]) * S * fx * Z, y = (ay - p.seat[1]) * S * Z;
    const a = lean * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return { x: G.seat.x + (slide + x * c - y * s), y: G.seat.y + hopY * Z + x * s + y * c };
  }
  const handAt = (G) => artAt(G, ...POSE[pose].hand);
  const distToBtn = (G, x, y) => Math.hypot(Math.max(G.btn.l - x, 0, x - G.btn.r), Math.max(G.btn.t - y, 0, y - G.btn.b));
  // the web grabs the body of the drawn arrow, not just its tip
  const GRAB = { x: 6, y: 6 };

  // ---------- the web: a verlet rope drawn as many silk fibres twisted together ----------
  const N = 24;
  function makeRope(a, b) {
    const pts = [];
    for (let i = 0; i < N; i++) { const t = i / (N - 1); pts.push({ x: ease(a.x, b.x, t), y: ease(a.y, b.y, t), ox: ease(a.x, b.x, t), oy: ease(a.y, b.y, t) }); }
    const F = 7, fibers = [], hairs = [];
    for (let i = 0; i < F; i++) fibers.push({
      ph: i / F * 6.283 + Math.random() * .6, a: .55 + Math.random() * .6, w: .55 + Math.random() * .5, al: .5 + Math.random() * .45,
      ang: (i / (F - 1) - .5) * 2.9 + (Math.random() - .5) * .3, rr: 9 + Math.random() * 5,
      th: i < 2 ? 9 : .62 + Math.random() * .36, broken: null,   // the two core fibres never fray
    });
    for (let i = 0; i < 9; i++) hairs.push({ t: .08 + Math.random() * .78, len: 4 + Math.random() * 8, side: Math.random() < .5 ? -1 : 1, ph: Math.random() * 6 });
    return { pts, fibers, hairs };
  }
  function stepRope(pts, seg, dt, pinA, pinB, grav = 900) {
    const d2 = dt * dt;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]; if ((i === 0 && pinA) || (i === pts.length - 1 && pinB)) continue;
      const vx = (p.x - p.ox) * .975, vy = (p.y - p.oy) * .975;
      p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + grav * d2;
    }
    if (pinA) { pts[0].x = pinA.x; pts[0].y = pinA.y; }
    if (pinB) { const e = pts[pts.length - 1]; e.x = pinB.x; e.y = pinB.y; }
    for (let it = 0; it < 22; it++) for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, k = (d - seg) / d / 2;
      const aF = (i === 0 && pinA), bF = (i + 1 === pts.length - 1 && pinB);
      if (aF && bF) continue;
      if (aF) { b.x -= dx * k * 2; b.y -= dy * k * 2; } else if (bF) { a.x += dx * k * 2; a.y += dy * k * 2; }
      else { a.x += dx * k; a.y += dy * k; b.x -= dx * k; b.y -= dy * k; }
    }
  }
  function strokeRun(P, a, b) {
    if (b - a < 1) return;
    g.beginPath(); g.moveTo(P[a][0], P[a][1]);
    for (let i = a + 1; i < b; i++) g.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2);
    g.lineTo(P[b][0], P[b][1]); g.stroke();
  }
  function looseEnd(p, q, f, s) {   // a frayed fibre end, curling and fluttering
    const dx = p[0] - q[0], dy = p[1] - q[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    const w = Math.sin(time * 14 + f.ph) * 3;
    g.beginPath(); g.moveTo(p[0], p[1]);
    g.quadraticCurveTo(p[0] + ux * 5 - uy * (3 + w) * s, p[1] + uy * 5 + ux * (3 + w) * s, p[0] + ux * 3 - uy * (7 + w) * s, p[1] + uy * 3 + ux * (7 + w) * s);
    g.stroke();
  }
  // u: tension 0..1, open: how far the end has fanned out round the cursor
  function drawWeb(R, u, alpha, open) {
    const P = R.pts, n = P.length; if (n < 2 || alpha <= .01) return;
    const cum = [0]; for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
    const Lt = cum[n - 1] || 1;
    const nor = P.map((p, i) => { const q = P[Math.min(n - 1, i + 1)], r = P[Math.max(0, i - 1)]; let nx = -(q.y - r.y), ny = q.x - r.x; const l = Math.hypot(nx, ny) || 1; return [nx / l, ny / l]; });
    const E = P[n - 1], B = P[Math.max(0, n - 5)], back = Math.atan2(B.y - E.y, B.x - E.x);
    const rad = 2.3 - 1.7 * u, jit = u > .5 ? (u - .5) * 2.4 : 0, fan = Math.min(34, Lt * .3);
    g.lineCap = 'round'; g.lineJoin = 'round';
    // a faint sheen under the cord
    g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
    g.strokeStyle = `rgba(255,255,255,${(.07 + .06 * u) * alpha})`; g.lineWidth = 5.5 * (1 - .55 * u); g.stroke();
    for (const f of R.fibers) {
      const Q = [];
      for (let i = 0; i < n; i++) {
        const p = P[i], s = cum[i], grow = Math.min(1, s / 14, (Lt - s) / 10 + (open > .01 ? 1 : 0));
        let o = grow * rad * f.a * Math.sin(s / (8 + 6 * u) + f.ph + time * (1.2 + 2 * u));
        o += jit * Math.sin(time * 75 + i * 2.3 + f.ph * 3) * grow;
        let x = p.x + nor[i][0] * o, y = p.y + nor[i][1] * o;
        if (open > .01) {   // the fibres fan out near the end and land round the cursor
          const k = open * smooth((s - (Lt - fan)) / fan);
          x += Math.cos(back + f.ang) * f.rr * k; y += Math.sin(back + f.ang) * f.rr * k;
        }
        Q.push([x, y]);
      }
      g.strokeStyle = `rgba(255,255,255,${f.al * alpha})`; g.lineWidth = f.w * (1 - .3 * u);
      if (f.broken == null) strokeRun(Q, 0, n - 1);
      else {
        const b = clamp(Math.round(f.broken * (n - 1)), 3, n - 4);
        strokeRun(Q, 0, b - 1); looseEnd(Q[b - 1], Q[b - 2], f, 1);
        strokeRun(Q, b + 1, n - 1); looseEnd(Q[b + 1], Q[b + 2], f, -1);
      }
    }
    // stray strands peeling off the cord, swept back along it; pulled flat when it is tight
    g.strokeStyle = `rgba(255,255,255,${.38 * alpha})`; g.lineWidth = .5;
    for (const h of R.hairs) {
      const i = Math.round(h.t * (n - 1)); if (i <= 0 || i >= n - 1) continue;
      const p = P[i], [nx, ny] = nor[i]; let tx = P[i + 1].x - P[i - 1].x, ty = P[i + 1].y - P[i - 1].y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const L = h.len * (1 - .45 * u), sd = h.side * (1 - .6 * u), wv = Math.sin(time * 3 + h.ph) * 1.6 * (1 - u);
      g.beginPath(); g.moveTo(p.x, p.y);
      g.quadraticCurveTo(p.x + nx * sd * L * .9 + tx * L * .3, p.y + ny * sd * L * .9 + ty * L * .3, p.x + nx * (sd * L * .7 + wv) + tx * L, p.y + ny * (sd * L * .7 + wv) + ty * L);
      g.stroke();
    }
  }
  // the web that lands on your cursor and wraps it
  function drawSplat(x, y, k, rot, alpha) {
    if (k <= .01 || alpha <= .01) return;
    const R = 14 * k, spokes = 9;
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = `rgba(255,255,255,${.07 * alpha})`; g.beginPath(); g.arc(0, 0, R * .8, 0, 6.283); g.fill();
    g.strokeStyle = `rgba(255,255,255,${.85 * alpha})`; g.lineWidth = .8; g.beginPath();
    const rr = (i) => R * (.82 + .18 * ((i * 7) % 3) / 2);
    for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.283 + (i % 2) * .1; g.moveTo(0, 0); g.lineTo(Math.cos(a) * rr(i), Math.sin(a) * rr(i)); }
    for (const f of [.3, .55, .8]) {
      for (let i = 0; i <= spokes; i++) {
        const a = i / spokes * 6.283 + (i % 2) * .1, r = rr(i % spokes) * f;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (!i) g.moveTo(px, py); else { const am = (i - .5) / spokes * 6.283; g.quadraticCurveTo(Math.cos(am) * r * .84, Math.sin(am) * r * .84, px, py); }
      }
    }
    g.stroke(); g.restore();
  }
  // decorative corner webs on the button once you are caught
  function drawCorner(x, y, sx, sy, k, alpha) {
    if (k <= .01) return;
    const R = 26 * k; g.save(); g.translate(x, y); g.scale(sx, sy);
    g.strokeStyle = `rgba(255,255,255,${.6 * alpha})`; g.lineWidth = .8; g.beginPath();
    for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2; g.moveTo(0, 0); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); }
    for (const f of [.35, .6, .85]) for (let i = 0; i < 4; i++) {
      const a0 = i / 4 * Math.PI / 2, a1 = (i + 1) / 4 * Math.PI / 2, am = (a0 + a1) / 2, r = R * f;
      g.moveTo(Math.cos(a0) * r, Math.sin(a0) * r); g.quadraticCurveTo(Math.cos(am) * r * .84, Math.sin(am) * r * .84, Math.cos(a1) * r, Math.sin(a1) * r);
    }
    g.stroke(); g.restore();
  }
  // spidey sense: squiggles tingling out of his head
  // spidey sense: little orange tingle marks around his head
  let senseT = 9;
  // the middle of his head in each pose's art: the centre of the two eye lenses, nudged up to the middle of the skull
  const HEAD = {};
  for (const k of Object.keys(RIG)) {
    const xs = RIG[k].lenses.flat().map(p => p[0]), ys = RIG[k].lenses.flat().map(p => p[1]);
    HEAD[k] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2 - 25];
  }
  function drawSense(cx, cy, k, Z) {
    if (k <= .01) return;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + s * (.5 + i * .45), ca = Math.cos(a), sa = Math.sin(a);
      const r0 = (45 + 3 * Math.sin(time * 9 + i * 2)) * Z, len = (15 - i * 2) * Z * (.6 + .4 * k), segs = 4;
      g.beginPath();
      for (let j = 0; j <= segs; j++) {
        const r = r0 + len * j / segs, z = (j % 2 ? 1 : -1) * 2.6 * Z * (j && j < segs ? 1 : 0) * (Math.sin(time * 40 + i) > 0 ? 1 : .7);
        const x = cx + ca * r - sa * z, y = cy + sa * r + ca * z; j ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = `rgba(255,150,80,${.95 * k})`; g.lineWidth = 1.7; g.stroke();
    }
    if (sensePulse > .01) {   // one ring rolling outward as he notices you
      const r = (42 + (1 - sensePulse) * 46) * Z;
      g.beginPath(); g.arc(cx, cy, r, Math.PI * 1.1, Math.PI * 1.9);
      g.strokeStyle = `rgba(255,150,80,${.45 * Math.min(1, sensePulse)})`; g.lineWidth = 1.2; g.stroke();
    }
    g.restore();
  }
  function puff(x, y, away, u) {     // dust kicked up from his feet
    dust.push({ x: x + (Math.random() - .5) * 14, y: y - 1, vx: away * (20 + Math.random() * 60) + (Math.random() - .5) * 30, vy: -(15 + Math.random() * 45 * (.5 + u)), r: 1.2 + Math.random() * 2, life: 1, t: .5 + Math.random() * .5 });
  }

  // ---------- the cursor the page draws (the orange arrow) follows the pull ----------
  window.spiderCursor = (x, y) => ((state === 'pull' || state === 'reel' || state === 'shoot') && grip > 0) || caught || drift
    ? { x: x + offX, y: y + offY, k: 0 } : { x, y, k: 0 };

  // ---------- input ----------
  foot.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    const f = foot.getBoundingClientRect(); mx = e.clientX - f.left; my = e.clientY - f.top; kick();
  });
  foot.addEventListener('pointerleave', () => { mx = my = null; caught = false; pin = null; drift = null; if (state === 'pull' || state === 'reel') snap(); else if (state === 'shoot') release(); kick(); });
  addEventListener('scroll', kick, { passive: true });
  // while you are caught, scrolling is struggling: it strains the web instead of moving the page, until it breaks
  addEventListener('wheel', e => {
    if (state !== 'pull' || grip < .4) return;
    e.preventDefault(); wheelPush += Math.min(120, Math.abs(e.deltaY) + Math.abs(e.deltaX)) * .55; shake = Math.min(1, shake + .12); kick();
  }, { passive: false });
  addEventListener('keydown', e => { if (e.key === 'Escape' && state === 'pull') release(); });
  // only keyboard focus lights him up: when the booking popup closes, focus goes back to the button, and that must not look pressed
  const kbFocus = () => { try { return btn.matches(':focus-visible'); } catch (e) { return false; } };
  btn.addEventListener('focus', () => { if (state === 'idle' && kbFocus()) set('happy'); kick(); });
  btn.addEventListener('blur', () => { if (state === 'happy' && mx === null) set('idle'); kick(); });
  btn.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') btn.blur(); });   // a tap shouldn't leave the button looking held
  foot.addEventListener('click', e => {
    if (!caught || !pin || e.target.closest('a, button, input, textarea, select, label')) return;
    btn.click();
  });
  btn.addEventListener('click', () => { caught = false; pin = null; mx = my = null; drift = null;   // the popup covers the page: forget the old cursor spot so nothing stays lit when it closes
    set('cheer'); cheerT = 0; hopV = -330; setPose('cheer'); SND.yay(); kick(); });
  // (on touch he cheers on the click itself: changing anything at touch-down makes iPhones eat the first tap)

  function release() {   // let go quietly (you made it to the button, or pressed Escape)
    if (rope) { frags.push({ R: rope, life: 1, pinHand: true }); rope = null; }
    grip = 0; effort = 0; set('idle');
  }
  function snap() {      // the web breaks in the middle: both halves whip back, he goes over
    if (!rope) return;
    const k = 9 + (Math.random() * 6 | 0), P = rope.pts;
    const half = (pts) => ({ pts: pts.map(p => ({ ...p })), fibers: rope.fibers.map(f => ({ ...f, broken: null })), hairs: rope.hairs.slice(0, 4) });
    const a = half(P.slice(0, k + 1)), b = half(P.slice(k));
    const ax = P[k].x - P[k - 1].x, ay = P[k].y - P[k - 1].y;
    a.pts[a.pts.length - 1].ox += ax * 4; a.pts[a.pts.length - 1].oy += ay * 4; b.pts[0].ox -= ax * 4; b.pts[0].oy -= ay * 4;
    frags.push({ R: a, life: 1, pinHand: true, snap: true }, { R: b, life: 1, pinHand: false, snap: true, tail: true });
    rope = null; grip = 0; effort = 0; splat = 0;
    set('fall'); setPose('fall'); leanV += -dir * 260; hopV = -160; cooldown = 1.9; shake = 1; morphV -= 9;
    SND.snap(); SND.whoa();
  }

  // ---------- frame ----------
  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; time += dt; stateT += dt;
    if (cooldown > 0) cooldown -= dt;
    const G = geo(); const seat = G.seat;

    // cursor speed and direction (smoothed)
    if (mx !== null) {
      const ivx = (mx - pmx) / Math.max(dt, .001), ivy = (my - pmy) / Math.max(dt, .001);
      vxm = ease(vxm, ivx, .35); vym = ease(vym, ivy, .35); speed = Math.hypot(vxm, vym); pmx = mx; pmy = my;
    }
    const have = mx !== null && fine && !reduce;
    const d = have ? distToBtn(G, mx, my) : 1e9;
    if (have && Math.abs(mx - seat.x) > 18 && state !== 'pull' && state !== 'fall') dir = mx < seat.x ? -1 : 1;

    // ---- the state machine ----
    switch (state) {
      case 'idle':
        setPose('idle'); eyeGoal = peek > 0 ? { t: .2, b: 0, sl: .45 } : { t: .04, b: 0, sl: 0 };
        if (have && d === 0) { set('happy'); break; }
        if (have && cooldown <= 0 && d < 300) { set('notice'); sensePulse = 1; senseT = 0; SND.oh(); popV += .8; }
        break;
      case 'notice': {      // he has seen you: spidey sense, leans in, eyes narrow, the closer you are the more
        setPose('idle'); const k = Math.max(0, 1 - d / 300);
        eyeGoal = { t: .12 + .2 * k, b: 0, sl: .25 + .4 * k };
        if (!have || d >= 320) set('idle'); else if (d === 0) set('happy');
        else if (d < 210 && stateT > .3) { set('aim'); setPose('aim'); }
        break;
      }
      case 'aim':           // wrist up, about to shoot
        setPose('aim'); eyeGoal = { t: .3, b: 0, sl: .55 };
        if (!have || d > 260) set('idle'); else if (d === 0) set('happy');
        else if (stateT > .22) { const h = handAt(G); rope = makeRope(h, h); shootP = 0; splay = 0; set('shoot'); popV += 1.4; leanV += dir * 90; SND.thwip(); }
        break;
      case 'shoot': {       // the web flies out to where the cursor is now
        setPose('aim'); eyeGoal = { t: .22, b: 0, sl: .4 };
        shootP = Math.min(1, shootP + dt / .13);
        if (!have) { release(); break; }
        const h = handAt(G), e = 1 - Math.pow(1 - shootP, 3);
        const tip = { x: ease(h.x, mx + GRAB.x, e), y: ease(h.y, my + GRAB.y, e) };
        const L = Math.hypot(tip.x - h.x, tip.y - h.y);
        stepRope(rope.pts, Math.max(1, L / (N - 1)), dt, h, tip, 200);
        if (shootP >= 1) { rest = Math.hypot(mx - h.x, my - h.y); splat = 0; grip = 0; effort = 0; said = false; set('pull'); SND.splat(); zoomV += .5; }
        break;
      }
      case 'pull': {        // the tug of war
        if (!have) { release(); break; }
        const h = handAt(G);
        grip = Math.min(1, grip + dt / .35);
        const tx = mx + offX, ty = my + offY, L = Math.hypot(tx - h.x, ty - h.y);
        // slack is taken up when you come closer; he reels in slowly; holding still never breaks the web
        rest = Math.max(30, Math.min(rest, L), L - 160, rest - dt * 30 * grip);
        // breaking free takes a long drag away from him (or a lot of scrolling); he wins back ground if you stop
        const rx = mx - h.x, ry = my - h.y, rl = Math.hypot(rx, ry) || 1, away = (vxm * rx + vym * ry) / rl;
        effort += (away > 0 ? away : away * .5) * dt + wheelPush; wheelPush = 0;
        effort = Math.max(0, effort - dt * 70);
        tension = Math.min(1.25, Math.max((L - rest) / 300, effort / ESC, (L - 300) / 460));   // the further out, the tighter
        const u = Math.min(1, tension);
        // the drawn cursor is dragged toward him: the harder it gets, the further it lags behind your hand
        const want = Math.min(150, 30 + 120 * u) * grip, ux = h.x - mx, uy = h.y - my, ul = Math.hypot(ux, uy) || 1;
        offX = ease(offX, ux / ul * Math.min(want, ul * .7), .12); offY = ease(offY, uy / ul * Math.min(want, ul * .7), .12);
        if (effort > ESC || L > 760) { snap(); break; }
        setPose(tension > .45 ? 'strain' : 'pull');
        eyeGoal = { t: .32 + .25 * u, b: tension > .6 ? .12 : 0, sl: .5 + .3 * u };
        // fibres fray one by one as it gets close to breaking
        for (const f of rope.fibers) if (f.broken == null && tension > f.th) { f.broken = .3 + Math.random() * .4; SND.tick(); shake = Math.min(1, shake + .25); }
        // tight web: no sag, it straightens and thins out as you pull
        stepRope(rope.pts, Math.max(1, L / (N - 1) * (1 + .08 * Math.pow(1 - u, 3))), dt, h, { x: tx + GRAB.x, y: ty + GRAB.y }, 520 * Math.pow(1 - u, 3) + 6);
        splat = Math.min(1, splat + dt / .18); splay = Math.min(1, splay + dt / .25);
        // effort noises and dust from his feet
                if (tension > .22) { dustAcc += dt * (6 + 40 * u); const fp = artAt(G, POSE[pose].seat[0], POSE[pose].seat[1]); while (dustAcc > 1) { dustAcc--; puff(fp.x, fp.y, -dir, u); } }
        // close to the button (within about 100px): he gives one big tug and yanks you onto it
        if (d > 0 && d < 100 && grip > .7 && effort < ESC * .6) {
          reelT = 0; reelFrom = { x: offX, y: offY }; pin = null; set('reel');
          SND.strain(0); SND.effort();
          SND.thwip(.78); leanV += -dir * 240; hopV = -90; popV += 1.2; zoomV += .9; shake = Math.min(1, shake + .45); morphV += 8;
          break;
        }
        // made it onto the button: caught
        if (d === 0 || (tx >= G.btn.l && tx <= G.btn.r && ty >= G.btn.t && ty <= G.btn.b)) {
          if (d === 0) { offX = 0; offY = 0; }
          frags.push({ R: rope, life: 1, pinHand: true }); rope = null; effort = 0;
          caught = true; set('happy'); cornerT = 0; corner = 0; hopV = -140; happyV += 9; SND.hee();
        }
        break;
      }
      case 'reel': {        // the yank: the web whips your cursor onto the button
        if (!have) { release(); break; }
        reelT += dt; const k = Math.min(1, reelT / .24), e = 1 - Math.pow(1 - k, 3);
        const b = G.btn;
        if (!pin) pin = { fx: Math.min(.8, Math.max(.34, (mx - b.l) / b.w)), fy: .5, mx, my };   // a spot inside the button, kept as a fraction so zoom can't push it off
        const tgt = { x: b.l + b.w * pin.fx, y: b.t + b.h * pin.fy };
        offX = ease(reelFrom.x, tgt.x - mx, e); offY = ease(reelFrom.y, tgt.y - my, e);
        const h = handAt(G), tx = mx + offX, ty = my + offY, L = Math.hypot(tx - h.x, ty - h.y);
        tension = .85; setPose('strain'); eyeGoal = { t: .5, b: .12, sl: .7 };
        stepRope(rope.pts, Math.max(1, L / (N - 1)), dt, h, { x: tx + GRAB.x, y: ty + GRAB.y }, 6);
        if (k >= 1) {
          frags.push({ R: rope, life: 1, pinHand: true }); rope = null; effort = 0; pin.mx = mx; pin.my = my;
          caught = true; set('happy'); cornerT = 0; corner = 0; hopV = -160; happyV += 10; shake = Math.min(1, shake + .3); SND.hee();
        }
        break;
      }
      case 'fall':          // tumbles back, surprised, then climbs back
        eyeGoal = { t: 0, b: 0, sl: 0 };
        if (stateT > .75) { set('idle'); setPose('idle'); hopV = -120; eyeGoal = { t: 0, b: 0, sl: -.2 }; }
        break;
      case 'happy':         // on the button: happy eyes, corner webs, stronger glow
        setPose('idle'); eyeGoal = { t: 0, b: 0, sl: 0 }; cornerT += dt;
        if (stateT < dt * 1.5 && !caught && have) { happyV += 7; SND.hee(); }
        if (caught) {   // the drawn cursor stays on the button until you clearly move away
          if (pin && have) {
            // held on the button only until you move your mouse a little; then it glides back to you, never stuck
            const b = G.btn; offX = b.l + b.w * pin.fx - mx; offY = b.t + b.h * pin.fy - my;   // exactly on its spot, so letting go starts from where it is
            if (Math.hypot(mx - pin.mx, my - pin.my) > 2) { pin = null; caught = false; drift = { x: mx, y: my }; cooldown = 1.5; if (d > 0) set('idle'); }
          }
          if (!pin) { offX = ease(offX, 0, .12); offY = ease(offY, 0, .12); }   // a normal catch: the cursor glides back to your mouse
          if (!have || d > 140) { caught = false; pin = null; cooldown = 1.2; set('idle'); }
        } else if (!(have && d === 0) && !(document.activeElement === btn && kbFocus())) set('idle');
        break;
      case 'cheer':
        cheerT += dt; eyeGoal = { t: 0, b: 0, sl: 0 }; setPose('cheer');
        if (stateT > .9) { set(have && d === 0 ? 'happy' : 'idle'); setPose('idle'); }
        break;
    }
    if (drift) {   // after a yank: the cursor moves 1:1 with your mouse and closes the gap only as you move, so there is no jump
      if (mx === null || state === 'pull' || state === 'shoot') drift = null;
      else {
        const md = Math.hypot(mx - drift.x, my - drift.y), k = Math.exp(-md / 110);
        offX *= k; offY *= k; drift.x = mx; drift.y = my;
        if (Math.abs(offX) < .5 && Math.abs(offY) < .5) { offX = offY = 0; drift = null; }
      }
    } else if (state !== 'pull' && state !== 'reel' && state !== 'shoot' && !caught) { offX = ease(offX, 0, .2); offY = ease(offY, 0, .2); }
    if (state !== 'pull') tension = ease(tension, 0, .2);
    wrap.classList.toggle('sp-glow', state === 'happy' || state === 'cheer');
    const locked = SND.on && SND.state !== 'running';
    if (sndBtn) sndBtn.classList.toggle('sp-snd-hint', locked && state !== 'idle');
    hear.classList.toggle('on', fine && locked && state !== 'idle');   // nudge: one click lets him be heard
    SND.creak(state === 'pull' ? Math.min(1, tension) : 0); SND.strain(state === 'pull' ? tension : 0);

    // ---- body: lean, hop, squash, all on springs ----
    // leaning in toward you when he notices and aims; leaning back, away from you, when he pulls
    const lg = (state === 'pull' || state === 'reel') ? -dir * (3 + 9 * Math.min(1, tension)) : state === 'notice' ? dir * 4 : state === 'aim' ? dir * 6 : 0;
    leanV += ((lg - lean) * 140 - leanV * 16) * dt; lean += leanV * dt;
    if (state === 'fall') lean = clamp(lean, -80, 80);
    // feet slide a little toward you when he is pulled hard, then regain grip
    const slideGoal = state === 'pull' ? dir * Math.max(0, tension - .55) * 22 : 0;
    slide = ease(slide, slideGoal, tension > .8 ? .25 : .08);
    hopV += (-hopY * 260 - hopV * 14) * dt; hopY += hopV * dt;
    if (hopY > 0 && state !== 'cheer') hopY = 0;
    popV += ((1 - pop) * 320 - popV * 18) * dt; pop += popV * dt;
    const breathe = reduce ? 0 : Math.sin(time * 2.2) * .012;
    // happy eyes pop in on a bouncy spring
    const hGoal = state === 'happy' ? 1 : 0;
    happyV += ((hGoal - happyK) * 260 - happyV * 15) * dt; happyK += happyV * dt;

    // idle life: blink (sometimes twice), look around when you are not near, fidget now and then
    if (!reduce) {
      nextBlink -= dt; if (nextBlink <= 0) { blink = (state === 'happy' || pose === 'cheer') ? 0 : 1; nextBlink = Math.random() < .2 ? .22 : 2.2 + Math.random() * 3.5; }
      blink = Math.max(0, blink - dt / .14);
      if (state === 'idle') {
        nextFidget -= dt; if (nextFidget <= 0) { hopV = -90 - Math.random() * 60; leanV += (Math.random() - .5) * 120; nextFidget = 6 + Math.random() * 6; }
      }
    }
    if (have) { lookX = mx; lookY = my; }
    else if (!fine && peek > 0) { lookX = seat.x - dir * 40; lookY = seat.y - 260; }   // phones: on the sense he looks up, at you
    else { nextLook -= dt; if (nextLook <= 0) { lookX = seat.x + (Math.random() - .5) * (fine ? 600 : 900); lookY = seat.y - 80 + (Math.random() - .3) * (fine ? 200 : 320); nextLook = fine ? 2 + Math.random() * 3 : 1.2 + Math.random() * 2; } }
    if (!fine && !reduce) {
      peek = Math.max(0, peek - dt);
      // now and then he gets curious on his own: a squint and a little lean
      nextPeek -= dt; if (state === 'idle' && nextPeek <= 0) { if (Math.random() < .5) { peek = .9; leanV += (Math.random() - .5) * 90; } nextPeek = 4 + Math.random() * 4; }
      // the swing: slow and lazy, faster for a moment after a tap or a sense
      legAmp = ease(legAmp, state === 'cheer' ? 1.7 : peek > 0 ? 1.35 : 1, .05); legT += dt * (2.4 + legAmp);
      const L2 = layers.idle._legs;
      if (L2) L2.forEach((leg, i) => {
        const a = Math.sin(legT + i * Math.PI) * 40 * legAmp, z = Math.sin(legT * .5 + i) * 3;
        leg.style.transform = `perspective(90px) rotateX(${a.toFixed(1)}deg) rotate(${(z + (i ? -2 : 2) * Math.sin(legT + i * Math.PI)).toFixed(1)}deg)`;
      });
    }
    const hx = seat.x, hy = seat.y - 60;
    const aGoal = reduce ? 0 : clamp((lookX - hx) / 380, -1, 1) * 11;
    headA = ease(headA, aGoal, .12); headY = ease(headY, reduce ? 0 : clamp((lookY - hy) / 300, -1, 1) * 3, .12);

    // eyes
    for (const k of ['t', 'b', 'sl']) eye[k] = ease(eye[k], eyeGoal[k], .2);
    const lidT = Math.min(1.05, eye.t + blink * (1.05 - eye.t));
    const L = lids[pose];
    if (L) for (const l of L) {
      const W = l.x1 - l.x0, H = l.y1 - l.y0, cx = (l.x0 + l.x1) / 2, x0 = l.x0 - 6, x1 = l.x1 + 6;
      const yT = (x) => l.y0 + H * lidT + eye.sl * H * .45 * ((x - cx) / (W / 2)) * l.inner;
      l.top.setAttribute('d', `M${x0},${l.y0 - 6}L${x1},${l.y0 - 6}L${x1},${yT(x1)}L${x0},${yT(x0)}Z`);
      if (eye.b > .01) {
        let dd = `M${x0},${l.y1 + 6}`;
        for (let i = 0; i <= 14; i++) { const u = i / 14, x = l.x0 + W * u; dd += `L${x},${l.y1 - H * eye.b * Math.pow(Math.sin(Math.PI * u), .7)}`; }
        l.bot.setAttribute('d', dd + `L${x1},${l.y1 + 6}Z`);
      } else l.bot.setAttribute('d', '');
    }
    for (const l of lids.idle) if (l.happy) {
      const k = clamp(happyK, 0, 1.3);
      l.happy.style.opacity = clamp(happyK * 2, 0, 1).toFixed(3);
      l.happy.setAttribute('transform', `translate(${l.hc[0]},${l.hc[1]}) rotate(${l.rot}) scale(${(.5 + .5 * k).toFixed(3)})`);
    }

    // place the character
    const fx = POSE[pose].face === dir ? 1 : -1;
    sp.style.transform = `translate(${(btn.offsetWidth * .74).toFixed(1)}px,0)`;
    if ((Math.abs(offX) > .2 || Math.abs(offY) > .2) && mx !== null && window.__placeYou) window.__placeYou(mx + G.f.left, my + G.f.top);
    rigEl.style.transform = `translate(${slide.toFixed(2)}px,${hopY.toFixed(2)}px) rotate(${lean.toFixed(2)}deg) scale(${(fx * (2 - pop)).toFixed(3)},${(pop + breathe).toFixed(3)})`;
    if (layers.idle._head) layers.idle._head.style.transform = `translateY(${headY.toFixed(2)}px) rotate(${(headA * fx).toFixed(2)}deg)`;

    // ---- the button strains toward you, glowing hotter; it wobbles back like jelly when let go ----
    const mGoal = (state === 'pull' || state === 'reel') ? Math.min(1, tension) * grip : 0;
    morphV += ((mGoal - morph) * 300 - morphV * 12) * dt; morph += morphV * dt;
    if (Math.abs(morph) > .004 || Math.abs(morphV) > .02) {
      const m = morph, mc = clamp(m, 0, 1), fl = .08 * mc * Math.sin(time * 11);
      btn.style.transformOrigin = dir < 0 ? '100% 60%' : '0% 60%';
      btn.style.transform = `translateX(${(dir * 4 * m).toFixed(2)}px) scale(${(1 + .05 * m).toFixed(4)},${(1 - .035 * m).toFixed(4)})`;
      btn.style.boxShadow = `0 0 0 ${(1 + mc).toFixed(2)}px rgba(255,150,90,${(.55 + .4 * mc).toFixed(3)}),0 ${(10 + 8 * mc).toFixed(1)}px ${(30 + 34 * mc).toFixed(1)}px -8px rgba(254,89,0,${(.5 + .45 * mc + fl).toFixed(3)})`;
      styled = true;
    } else if (styled) { btn.style.transform = btn.style.transformOrigin = btn.style.boxShadow = ''; styled = false; }

    // ---- camera: when you are caught it pushes in on the button, shakes when the web frays or breaks ----
    const zGoal = (state === 'pull' || state === 'reel') ? (.025 + .05 * Math.min(1, tension)) * grip : (state === 'happy' && caught) ? .012 : 0;
    zoomV += ((zGoal - zoom) * 90 - zoomV * 13) * dt; zoom += zoomV * dt;
    shake = Math.max(0, shake - dt * 2.6);
    const sk = reduce ? 0 : shake * 5 + (state === 'pull' && tension > .75 ? (tension - .75) * 7 : 0);
    if (Math.abs(zoom) > .0005 || sk > .05) {
      const ox = wrap.offsetLeft + wrap.offsetWidth / 2, oy = wrap.offsetTop + wrap.offsetHeight / 2;
      stage.style.transformOrigin = `${ox}px ${oy}px`;
      stage.style.transform = `translate(${((Math.random() - .5) * sk).toFixed(2)}px,${((Math.random() - .5) * sk).toFixed(2)}px) scale(${(1 + zoom).toFixed(4)})`;
      vig.style.opacity = clamp(zoom / .055, 0, 1).toFixed(3);
      vig.style.setProperty('--vx', ((G.btn.l + G.btn.r) / 2).toFixed(0) + 'px'); vig.style.setProperty('--vy', ((G.btn.t + G.btn.b) / 2).toFixed(0) + 'px');
    } else if (stage.style.transform) { stage.style.transform = ''; vig.style.opacity = 0; }

    // ---- the web layer ----
    // spidey sense
    const sGoal = (state === 'notice' ? .55 : state === 'aim' ? .4 : 0);
    sensePulse = Math.max(0, sensePulse - dt / 1.1); senseT += dt;
    sense = ease(sense, Math.max(sGoal, sensePulse), .18);
    // corner webs: grow in, hold, fade
    const cGoal = state === 'happy' && cornerT < 2.2 ? 1 : 0;
    corner = ease(corner, cGoal, cGoal ? .12 : .06);
    // speed: the web layer covers the whole footer, so only wipe it when something is (or just was) drawn on it
    const inkNow = (!reduce && sense > .01) || dust.length > 0 || !!rope || frags.length > 0 || corner > .01;
    if (inkNow || inked) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, FW, FH); }
    inked = inkNow;
    if (!reduce && sense > .01) { const hc = artAt(G, 140, 150); drawSense(hc.x, hc.y, sense, G.Z); }
    // dust
    dust = dust.filter(p => {
      p.life -= dt / p.t; p.vx *= .94; p.vy = p.vy * .94 + 30 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6;
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fillStyle = `rgba(236,222,206,${(.32 * Math.max(0, p.life)).toFixed(3)})`; g.fill();
      return p.life > 0;
    });
    if (rope) {
      const u = (state === 'pull' || state === 'reel') ? Math.min(1, tension) : 0;
      drawWeb(rope, u, 1, splay);
      if ((state === 'pull' || state === 'reel')) { const e = rope.pts[N - 1]; drawSplat(e.x, e.y, splat * (1 + .25 * Math.sin(Math.min(1, splat) * 3.14)), .4 + Math.sin(time * .8) * .1, 1); }
    }
    const h = handAt(G);
    frags = frags.filter(fr => {
      fr.life -= dt / (fr.snap ? .5 : .3);
      const pts = fr.R.pts, seg = fr.pinHand ? 1.5 + 5 * fr.life : 4 + 4 * fr.life;   // both halves shrink back like elastic
      stepRope(pts, seg, dt, fr.pinHand ? h : null, null, 260);
      drawWeb(fr.R, 0, Math.max(0, fr.life), 0);
      if (fr.tail) { const e = pts[pts.length - 1]; drawSplat(e.x, e.y, Math.max(0, fr.life), time, Math.max(0, fr.life)); }
      return fr.life > 0;
    });
    if (corner > .01) {
      const B = G.btn, r = 6;
      drawCorner(B.l + r, B.t + r, 1, 1, corner, corner); drawCorner(B.r - r, B.b - r, -1, -1, corner, corner);
    }

    // keep running while anything moves
    const busy = inView && (have || state !== 'idle' || rope || frags.length || dust.length || Math.abs(leanV) > .5 || Math.abs(hopV) > .5 || corner > .01 || sense > .01 || styled || zoom > .0005 || !reduce);
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  }
  window.__sp = () => ({ state, pose, mx, my, dir, tension: +tension.toFixed(2), effort: Math.round(effort), rope: !!rope, zoom: +zoom.toFixed(3), inView, raf: !!raf });
  fineMQ.addEventListener('change', e => {
    fine = e.matches; sp.classList.toggle('sp-touch', !fine);
    if (!fine) { mx = my = null; rope = null; caught = false; pin = null; drift = null; offX = offY = 0; set('idle'); setPose('idle'); }
    kick();
  });
  function kick() { if (!raf && inView) { raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) { size(); kick(); } }, { rootMargin: '100px' }).observe(foot);
  // phones have no cursor to sense, so he senses you as his ledge scrolls into view
  if (!reduce) new IntersectionObserver(es => {
    if (fine || !es[0].isIntersecting || time - lastSense < 4) return;
    lastSense = time; sensePulse = 1; senseT = 0; peek = 1.6; popV += .8; hopV = -120; SND.oh(); kick();
  }, { threshold: .9 }).observe(wrap);
})();
