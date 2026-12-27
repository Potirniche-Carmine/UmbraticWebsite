// One function of time draws the whole film, so every frame is the same each time it is rendered.
const tall = new URLSearchParams(location.search).has('tall');
document.documentElement.classList.toggle('tall', tall);
const LENGTH = 15;
const SW = tall ? 1080 : 1920, SH = tall ? 1350 : 1080;
const stage = document.getElementById('stage');

// Motion.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, p) => a + (b - a) * p;
const at = (t, start, length) => clamp((t - start) / length);
const out = p => 1 - (1 - p) ** 4;
const inOut = p => (p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);
/** A spring let go at `start`: 0 to 1 in about `length` seconds, going a little past it by `bounce`. */
const spring = (t, start, length = .6, bounce = .18) => {
  const x = t - start; if (x <= 0) return 0;
  const damping = 1 - bounce, w = 2 * Math.PI / length, wd = w * Math.sqrt(1 - damping * damping);
  return 1 - Math.exp(-damping * w * x) * (Math.cos(wd * x) + damping * w / wd * Math.sin(wd * x));
};
/** In at `a`, out at `b`. */
const during = (t, a, b, fade = .3) => Math.min(out(at(t, a, fade)), 1 - at(t, b, fade));

// Drawing.
const html = (parent, markup) => { parent.insertAdjacentHTML('beforeend', markup); return parent.lastElementChild; };
const put = (el, {x = 0, y = 0, s = 1, o = 1, blur = 0, r = 0}) => {
  el.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`;
  el.style.opacity = o; el.style.visibility = o <= .001 ? 'hidden' : 'visible';
  el.style.filter = blur > .05 ? `blur(${blur}px)` : '';
};
const icon = (d, size = 18, color = '#c4c4c0', width = 1.8) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const PLUS = 'M12 5v14M5 12h14', CHECK = 'M5 12.5l4.5 4.5L19 7.5', UP = 'M12 19V5M6 11l6-6 6 6', CHAT = 'M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7l-4 3V7a3 3 0 0 1 3-3Z';
const face = cli => `<img class="face" src="../../assets/cli/${cli}.svg" alt="">`;
const person = size => `<svg class="face" width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#4a4a4c"/><circle cx="12" cy="8.65" r="2.95" fill="#fff"/><path d="M6.4 17.35C7.05 14.55 9.2 13 12 13s4.95 1.55 5.6 4.35c.08.35-.18.65-.54.65H6.94c-.36 0-.62-.3-.54-.65Z" fill="#fff"/></svg>`;

const WORKERS = [
  {cli: 'claude', model: 'Claude Opus 5.5', task: 'Coupon field', code: [
    '<span class="k">export function</span> <span class="f">Coupon</span>() {', '  <span class="k">const</span> [code, setCode] =', '    <span class="f">useState</span>(<span class="s">\'\'</span>);', '  <span class="k">return</span> &lt;<span class="f">Field</span>', '    value={code}', '    onApply={apply} /&gt;;', '}']},
  {cli: 'codex', model: 'GPT-6.2 Sol', task: 'Discount on the server', code: [
    '<span class="k">const</span> coupon = <span class="k">await</span>', '  <span class="f">findCoupon</span>(code);', '<span class="k">if</span> (<span class="f">expired</span>(coupon))', '  <span class="k">throw</span> <span class="f">invalid</span>(code);', 'order.total =', '  <span class="f">discount</span>(order, coupon);', '<span class="k">return</span> <span class="f">save</span>(order);']},
  {cli: 'grok', model: 'Grok 4.7', task: 'Tests', code: [
    '<span class="f">test</span>(<span class="s">\'takes 20% off\'</span>, () =&gt; {', '  <span class="f">apply</span>(<span class="s">\'SPRING20\'</span>);', '  <span class="f">expect</span>(total)', '    .<span class="f">toBe</span>(<span class="n">73.60</span>);', '});', '<span class="f">test</span>(<span class="s">\'refuses old codes\'</span>,', '  () =&gt; <span class="f">refuses</span>(<span class="s">\'OLD\'</span>));']},
];
const ASK = 'Add coupon codes to checkout';

// The window. The phone's cut has a narrower one, with Members sliding over the chat.
const W = tall ? 500 : 1240, H = tall ? 580 : 740;
const chatX = tall ? 64 : 296, chatW = W - chatX - (tall ? 0 : 300);
html(stage, '<div id="glow"></div>');
const world = html(stage, '<div id="world"></div>');
const win = html(world, `<div id="win" style="width:${W}px;height:${H}px">
  <div id="rail"></div>
  ${tall ? '' : `<div id="side"><div class="head">Storefront</div><div class="label">Chats</div>
    <div class="item on">${icon(CHAT, 17)}Coupon codes</div><div class="item">${icon(CHAT, 17)}Site dark mode</div>
    <div class="label">Direct Messages</div><div class="item">${face('claude')}Claude Opus 5.5</div><div class="item">${face('codex')}GPT-6.2 Sol</div><div class="item">${face('antigravity')}Gemini 4 Hydrogen</div><div class="item">${face('grok')}Grok 4.7</div></div>`}
  <div id="chat" style="left:${chatX}px;width:${chatW}px"><div class="head">Coupon codes</div>
    <div id="feed" style="bottom:98px"><div id="scroll">
      <div class="msg" id="you" style="top:18px">${person(29)}<b>You</b><p>${ASK}</p></div>
      <div class="msg" id="lead" style="top:84px">${face('claude')}<b>Claude Opus 5.5</b><p>On it. Three workers, one part each.</p></div>
      ${WORKERS.map((w, i) => `<div class="row" style="top:${138 + i * 36}px">${face(w.cli)}<b>Worker ${i + 1}</b><span class="what">${w.task}</span><span class="state"><span class="busy">Working</span><span class="ok">Passed</span></span></div>`).join('')}
      <div class="msg" id="done" style="top:264px">${face('claude')}<b>Claude Opus 5.5</b><p>Coupon codes are in your checkout.</p></div>
      <div id="pic" style="top:318px"><strong>Order summary</strong><div class="code">SPRING20<i>Apply</i></div><div class="off">20% off applied</div><div class="sum"><span>Total</span><span>$73.60</span></div></div>
    </div></div>
    <div id="box"><div id="hint">Message</div><div id="typed"><span></span><i id="caret"></i></div><div class="plus">${icon(PLUS, 19)}</div><div id="send"></div></div>
  </div>
  <div id="members"><div class="head">Members</div>
    <div class="role" style="top:72px;color:#e9b75c">LEAD</div><div class="who" style="top:94px">${face('claude')}<b>Claude Opus 5.5</b><span>Default</span></div>
    <div class="role" id="count" style="top:156px;color:#5cc27a"></div><div id="add" style="top:149px">${icon(PLUS, 18)}</div>
    ${WORKERS.map((w, i) => `<div class="who worker" style="top:${180 + i * 54}px">${face(w.cli)}<b>${w.model}</b><span>Worker ${i + 1} · Default</span></div>`).join('')}
    <div id="revs" class="abs" style="left:0;right:0;top:0"><div class="role" style="top:304px;color:#c792ea">REVIEWER</div><div class="who" style="top:326px">${face('antigravity')}<b>Gemini 4 Hydrogen</b><span>Default</span></div></div>
  </div></div>`);
const $ = id => document.getElementById(id);
const rows = [...win.querySelectorAll('.row')], people = [...win.querySelectorAll('.worker')];

const tiles = ART.map(({svg, name}) => ({el: html(stage, `<div class="tile">${svg}</div>`), name: html(stage, `<div class="name">${name}</div>`)}));
const cards = WORKERS.map((w, i) => html(stage, `<div class="card"><div class="in">${face(w.cli)}<h4>Worker ${i + 1}</h4><h5>${w.task}</h5><div class="pass">${icon(CHECK, 34, '#0b0b0d', 3)}</div><pre>${w.code.map(line => `<div>${line}</div>`).join('')}</pre></div><div class="beam"></div></div>`));
const rev = html(stage, `<div id="rev">${face('antigravity')}<span>Reviewer</span></div>`);
html(stage, '<div id="mask"></div>');
const TITLES = [[.15, 1.75, 'Open a project'], [2.15, 4.1, 'Build a team from any AI'], [4.45, 6.85, 'Tell the lead what you want'], [7.2, 9.35, 'Workers build in parallel'], [9.65, 11.2, 'Every result gets checked'], [11.5, 12.75, 'It lands in your project']]
  .map(([from, to, text]) => ({from, to, el: html(stage, `<div class="title">${text.split(' ').map(word => `<span>${word}</span>`).join(' ')}</div>`)}));
const brand = html(stage, '<div id="brand"><div id="lock"><img src="../../brand/umbratic-mark.svg" alt=""><span>Umbratic</span></div><div id="line">Your AI team, in one chat</div></div>');
const cursor = html(stage, '<div id="cursor"><svg width="52" height="52" viewBox="0 0 24 24"><path d="M4 2.5v17.2l4.5-4.2 2.9 6.6 3.1-1.35-2.85-6.45H18Z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>');
const ring = html(stage, '<div class="abs"><div class="ring"></div></div>').firstElementChild;
const black = html(stage, '<div id="black"></div>');

// Where things are in the window, measured once before anything moves.
const place = el => { const r = el.getBoundingClientRect(), o = win.getBoundingClientRect(); return {x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height}; };
const middle = el => { const r = place(el); return {x: r.x + r.width / 2 || r.x + r.w / 2, y: r.y + r.h / 2}; };
let spot;

// The camera: the point of the window it looks at, and how close.
const FOCUS = tall ? {x: 540, y: 785} : {x: 960, y: 618};
const SHOTS = tall
  ? [[0, 0, 250, 290, 1.5], [1.35, .95, 250, 290, 1.86], [2.05, .95, 338, 226, 2.55], [4.0, .85, 282, 470, 2.3], [6.15, .9, 282, 236, 2.28], [7.05, .8, 250, 290, 1.7], [11.05, .9, 282, 285, 2.3], [12.75, .9, 250, 290, 1.5]]
  : [[0, 0, 620, 370, .9], [1.35, .95, 620, 370, 1.1], [2.05, .95, 985, 238, 1.95], [4.0, .85, 612, 630, 2.05], [6.15, .9, 612, 262, 1.8], [7.05, .8, 620, 370, 1.02], [11.05, .9, 612, 300, 1.62], [12.75, .9, 620, 370, .9]];
const camera = t => SHOTS.reduce((c, [start, length, x, y, s]) => {
  const p = length ? inOut(at(t, start, length)) : 1;
  return {x: mix(c.x, x, p), y: mix(c.y, y, p), s: Math.exp(mix(Math.log(c.s), Math.log(s), p))};
}, {x: 0, y: 0, s: 1});
const seen = (c, p) => ({x: FOCUS.x + (p.x - c.x) * c.s, y: FOCUS.y + (p.y - c.y) * c.s});

const CLICKS = [1.2, 3.05, 6.05];
const CARD = tall ? {w: 940, h: 296, x: i => 70, y: i => 262 + i * 322} : {w: 560, h: 420, x: i => 90 + i * 590, y: i => 318};
const INNER = {w: 560, h: 420};

function seek(t) {
  const c = camera(t);
  const open = inOut(at(t, 1.35, .75)), close = inOut(at(t, 12.65, .6));
  const away = Math.min(out(at(t, 7.05, .6)), 1 - inOut(at(t, 10.95, .6)));
  put($('glow'), {o: mix(.55, 1, .5 + .5 * Math.sin(t / LENGTH * 2 * Math.PI)), y: tall ? 160 : 80});
  world.style.transform = `translate(${FOCUS.x - c.x * c.s}px,${FOCUS.y - c.y * c.s}px) scale(${c.s})`;
  put(win, {o: open * (1 - close) * mix(1, .22, away), blur: away * 3 + close * 8});

  // Projects: four pictures, which become the rail once one is opened.
  const size = tall ? 210 : 230, gap = tall ? 90 : 90;
  tiles.forEach(({el, name}, i) => {
    const inn = spring(t, .1 + i * .07, .65, .25), go = inOut(at(t, 1.32 + Math.abs(i - 1) * .04, .85));
    const press = i === 1 ? 1 - .1 * during(t, 1.12, 1.24, .1) : 1;
    const col = tall ? i % 2 : i, line = tall ? Math.floor(i / 2) : 0, across = tall ? 2 : 4;
    const big = {x: SW / 2 + (col - (across - 1) / 2) * (size + gap), y: tall ? 560 + line * 350 : 590};
    const slot = seen(c, {x: 32, y: 40 + i * 54});
    const px = mix(size * inn * press, 42 * c.s, go), x = mix(big.x, slot.x, go), y = mix(big.y + 70 * (1 - inn), slot.y, go);
    put(el, {x: x - px / 2, y: y - px / 2, s: px / 100, o: Math.min(at(t, .1 + i * .07, .25), 1 - close) * mix(1, .22, away), blur: away * 3 / (px / 100) + close * 6});
    el.style.borderRadius = `${i === 1 ? mix(28, 30, go) : mix(28, 50, go)}px`;
    name.style.color = i === 1 && t > 1 ? '#fff' : '';
    put(name, {x: big.x - name.offsetWidth / 2, y: big.y + size / 2 + 26 + 30 * (1 - inn), o: at(t, .25 + i * .07, .3) * (1 - at(t, 1.25, .2))});
  });

  // The team: + adds a third worker.
  const slide = tall ? inOut(at(t, 2.0, .7)) - inOut(at(t, 4.0, .65)) : 1;
  $('members').style.transform = tall ? `translateX(${(1 - slide) * 310}px)` : '';
  people.forEach((el, i) => {
    const p = i < 2 ? spring(t, 2.35 + i * .1, .55, .2) : spring(t, 3.12, .6, .32);
    put(el, {x: (1 - p) * 26, o: clamp(p * 1.3)});
  });
  $('count').textContent = `WORKERS — ${t < 3.1 ? 2 : 3}`;
  $('revs').style.transform = `translateY(${spring(t, 3.08, .6, .2) * 54}px)`;
  $('add').style.background = `rgba(255,255,255,${.12 * during(t, 2.8, 3.5, .15)})`;

  // The request, typed and sent.
  const letters = t < 6.05 ? Math.floor(clamp((t - 4.6) / 1.05) * ASK.length + .001) : 0;
  $('typed').firstElementChild.textContent = ASK.slice(0, letters);
  $('caret').style.opacity = t > 4.35 && t < 6.05 && (letters && letters < ASK.length || (t * 2 % 1) < .6) ? 1 : 0;
  $('hint').style.opacity = letters || (t > 4.35 && t < 6.05) ? 0 : 1;
  const ready = letters ? 1 : 0;
  $('send').innerHTML = icon(UP, 17, ready ? '#1c1c1e' : '#5f5f5c', 2.2);
  $('send').style.background = ready ? '#f2f2f0' : '#ffffff17';
  $('send').style.transform = `scale(${1 - .16 * during(t, 5.97, 6.09, .08)})`;

  // The answer, its workers, and what came of it.
  const arrive = (el, start) => { const p = spring(t, start, .6, .12); put(el, {y: (1 - p) * 26, o: at(t, start, .22)}); };
  arrive($('you'), 6.08); arrive($('lead'), 6.4); arrive($('done'), 11.45);
  const shown = spring(t, 11.7, .65, .16);
  $('pic').style.transformOrigin = '0 0';
  put($('pic'), {y: (1 - shown) * 30, s: mix(.9, 1, shown), o: at(t, 11.7, .25)});
  const room = H - 53 - 98, end = 318 + 132 + 16;
  $('scroll').style.transform = `translateY(${-Math.max(0, end - room) * inOut(at(t, 11.1, .6))}px)`;

  // Each worker's row lifts out into a card of its own, and goes back once it has passed.
  cards.forEach((el, i) => {
    const up = inOut(at(t, 7.05 + i * .07, .75)), down = inOut(at(t, 10.9 + i * .05, .65)), p = up * (1 - down);
    const passed = 10.05 + i * .26;
    arrive(rows[i], 6.55 + i * .09);
    if (p > 0) put(rows[i], {o: 0});
    rows[i].querySelector('.ok').style.opacity = t > 10 ? 1 : 0;
    rows[i].querySelector('.busy').style.opacity = t > 10 ? 0 : 1;
    const r = spot.rows[i], from = seen(c, r);
    const w = mix(r.w * c.s, CARD.w, p), h = mix(r.h * c.s, CARD.h, p);
    const pop = 1 + .025 * during(t, passed, passed + .12, .16);
    put(el, {x: mix(from.x, CARD.x(i), p) - w * (pop - 1) / 2, y: mix(from.y, CARD.y(i), p) - h * (pop - 1) / 2, s: pop, o: p > 0 ? Math.min(at(p, 0, .12), 1) : 0});
    el.style.width = `${w}px`; el.style.height = `${h}px`; el.style.borderRadius = `${mix(12, 26, p)}px`;
    const ok = spring(t, passed, .5, .35);
    el.style.boxShadow = `0 0 0 ${mix(1.5, 3, clamp(ok))}px ${ok > .05 ? `rgba(92,194,122,${clamp(ok)})` : '#ffffff24'},0 40px 80px -30px #000`;
    const inner = el.firstElementChild, k = Math.min(1, w / CARD.w);
    inner.style.width = `${CARD.w}px`; inner.style.height = `${CARD.h}px`; put(inner, {s: k});
    put(el.querySelector('.pass'), {s: Math.max(0, ok), o: clamp(ok * 2)});
    // Its code, written a line after another at its own pace.
    [...el.querySelectorAll('pre div')].forEach((line, n) => {
      const q = at(t, 7.6 + i * .12 + n * (.235 + i * .015), .3);
      line.style.clipPath = `inset(0 ${(1 - q) * 100}% 0 0)`;
    });
    if (tall) el.querySelector('pre').firstElementChild.style.marginTop = `${-33 * clamp((t - 8.3 - i * .1) / .9, 0, 1) * 4}px`;
    const sweep = at(t, passed - .42, .5);
    put(el.lastElementChild, {x: mix(-220, w, sweep), o: sweep > 0 && sweep < 1 ? 1 : 0});
  });
  const checking = spring(t, 9.5, .6, .2) * (1 - out(at(t, 10.95, .35)));
  put(rev, {x: SW / 2 - rev.offsetWidth / 2, y: (tall ? 1235 : 850) + (1 - checking) * 60, o: clamp(checking)});

  TITLES.forEach(({from, to, el}) => {
    const gone = at(t, to, .28);
    [...el.children].forEach((word, i) => {
      const p = out(at(t, from + i * .055, .55));
      put(word, {y: (1 - p) * 34 - gone * 18, o: Math.min(p, 1 - gone), blur: (1 - p) * 10 + gone * 6});
    });
  });

  // The pointer: from one press to the next.
  const add = seen(c, spot.add), send = seen(c, spot.send);
  const tile = tall ? {x: 690 + 10, y: 575} : {x: SW / 2 - .5 * (size + gap) + 14, y: 610};
  const glide = (a, b, p) => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) - Math.sin(p * Math.PI) * 40});
  let hand = glide({x: SW * .8, y: SH + 60}, tile, inOut(at(t, .35, .75)));
  hand = glide(hand, add, inOut(at(t, 1.75, 1.1)));
  hand = glide(hand, send, inOut(at(t, 4.75, 1.1)));
  hand = glide(hand, {x: SW * .86, y: SH + 90}, inOut(at(t, 6.25, .8)));
  const pressed = Math.max(...CLICKS.map(k => during(t, k - .08, k + .04, .09)));
  put(cursor, {x: hand.x - 8, y: hand.y - 5, s: (tall ? 1.15 : 1) * (1 - .16 * pressed), o: t > 7.1 ? 0 : 1});
  const last = CLICKS.filter(k => t >= k).pop(), q = last ? at(t, last, .5) : 1;
  const where = [tile, add, send][CLICKS.indexOf(last)] ?? tile;
  put(ring.parentElement, {x: where.x, y: where.y, o: q < 1 ? 1 : 0});
  ring.style.transform = `scale(${mix(.15, 1.15, out(q))})`; ring.style.opacity = (1 - q) * .8;

  const mark = spring(t, 13.15, .8, .16);
  put($('lock'), {s: mix(.86, 1, mark), o: at(t, 13.15, .35), blur: (1 - out(at(t, 13.15, .5))) * 14});
  const line = out(at(t, 13.5, .6));
  put($('line'), {y: (1 - line) * 24, o: line});
  put(black, {o: at(t, LENGTH - .4, .36)});
}

window.ready = Promise.all([document.fonts.ready, ...[...document.images].map(image => image.decode())]).then(() => {
  spot = {rows: rows.map(place), add: middle($('add')), send: middle($('send'))};
  seek(0);
});
window.seek = seek; window.LENGTH = LENGTH;
if (new URLSearchParams(location.search).has('play')) window.ready.then(() => { const from = performance.now(); (function next() { seek((performance.now() - from) / 1000 % LENGTH); requestAnimationFrame(next); })(); });
