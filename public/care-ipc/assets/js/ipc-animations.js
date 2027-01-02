/* 間歇性充氣加壓原理頁：三組動態圖解
   動畫一 a1：單一氣囊充氣與放鬆｜動畫二 a2：由下往上順序梯度加壓｜動畫三 a3：靜脈回填時間測量
   各動畫的時間軸、說明文字都在對應的 renderA1 / renderA2 / renderA3 函式裡。 */

/* ===== 共用工具 ===== */
const _elCache = {}, _listCache = {};
function $(id) { return _elCache[id] || (_elCache[id] = document.getElementById(id)); }
function $$(sel) { return _listCache[sel] || (_listCache[sel] = Array.from(document.querySelectorAll(sel))); }
const REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function ease3(t) { const x = clamp01(t); return x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2; }
function lerp(a, b, t) { return a + (b - a) * t; }
function f1(v) { return v.toFixed(1); }
function setAttrs(el, o) { for (const k in o) el.setAttribute(k, o[k]); }
function show(el, on) { const v = on ? 'block' : 'none'; if (el.style.display !== v) el.style.display = v; }

// 說明文字：內容改變時淡出、換字、淡入
const _swap = {};
function swapText(boxId, pairs) {
  const sig = pairs.map(p => p[1]).join('|');
  const st = _swap[boxId] || (_swap[boxId] = { sig: null, t: 0 });
  if (st.sig === sig) return;
  const first = st.sig === null; st.sig = sig;
  const apply = () => pairs.forEach(([id, txt]) => { $(id).textContent = txt; });
  clearTimeout(st.t);
  if (first || REDUCE) { apply(); $(boxId).classList.remove('is-out'); return; }
  $(boxId).classList.add('is-out');
  st.t = setTimeout(() => { apply(); $(boxId).classList.remove('is-out'); }, 170);
}

// 步驟按鈕：目前步驟反白，底線顯示該步驟的進度
function setSteps(sel, segs, sec, allOn) {
  $$(sel).forEach((el, i) => {
    const a = segs[i][0], b = segs[i][1];
    const act = allOn || (sec >= a && sec < b), done = !act && sec >= b;
    const p = allOn ? 1 : clamp01((sec - a) / (b - a));
    el.classList.toggle('is-active', act); el.classList.toggle('is-done', done);
    el.setAttribute('aria-pressed', String(act));
    const fill = el._fill || (el._fill = el.querySelector('.sy-step-fill'));
    fill.style.transform = 'scaleX(' + p.toFixed(3) + ')';
  });
}

function setLive(k, on) { $(k + '-live').classList.toggle('is-paused', !on); }

/* ===== 三段式小腿：氣囊著色、光澤、狀態文字 ===== */
const BANDS = { l: [306, 370], m: [241, 305], u: [166, 240] };
const CH_COLOR = { l: '#1d8aa0', m: '#2fb3b6', u: '#5fcac6' };
const CH_MAX = { l: 0.72, m: 0.66, u: 0.6 };
function paintLeg(P, v, opt) {
  opt = opt || {};
  ['l', 'm', 'u'].forEach(k => {
    const el = $(P + '-ch-' + k), x = v[k];
    const sense = k === 'm' && opt.sense;
    setAttrs(el, {
      'fill': (sense || x > 0.02) ? CH_COLOR[k] : '#bdceda',
      'fill-opacity': (sense ? 0.26 : 0.16 + x * CH_MAX[k]).toFixed(3),
      'stroke': opt.active === k ? 'var(--sy-primary)' : '#748d9f',
      'stroke-width': opt.active === k ? '1.6' : '1.1',
      'stroke-dasharray': sense ? '4 2.5' : ''
    });
    // 立體感：充氣越飽滿，明暗越明顯，氣囊也略微鼓起
    const g = $(P + '-cg-' + k), vol = $(P + '-vol-' + k), cx = +g.dataset.cx, cy = +g.dataset.cy;
    vol.setAttribute('opacity', (sense ? 0.45 : 0.4 + x * 0.6).toFixed(3));
    const sx = 1 + x * 0.035, sy = 1 + x * 0.012;
    g.setAttribute('transform', `translate(${f1(cx)} ${f1(cy)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`);
  });
  // 充氣中的氣囊：一道光澤由下往上掃過；洩氣時由上往下
  const sh = $(P + '-shine');
  if (opt.shineBand && !REDUCE) {
    const [top, bot] = opt.shineBand, u = opt.shineT % 1;
    const y = opt.shineDown ? lerp(top - 14, bot - 14, u) : lerp(bot - 14, top - 14, u);
    setAttrs(sh, { y: f1(y), opacity: (0.75 * Math.sin(Math.PI * u)).toFixed(3) });
  } else sh.setAttribute('opacity', '0');
  show($(P + '-sense-badge'), !!opt.sense);
  show($(P + '-mid-lbl'), !opt.sense);
}
function setStatus(P, st) {
  ['l', 'm', 'u'].forEach(k => {
    const el = $(P + '-st-' + k), txt = st[k];
    if (el._t === txt) return; el._t = txt;
    el.textContent = txt;
    const on = txt !== '放鬆';
    el.setAttribute('fill', on ? (txt === '維持壓力' ? 'var(--sy-primary)' : 'var(--sy-accent)') : 'var(--sy-muted-foreground)');
    el.setAttribute('font-weight', on ? '600' : '400');
  });
}
// 左側「依序由下向上」箭頭：隨充氣進度填滿，光點停在正在充氣的區段
function setComet(P, y, op) {
  $(P + '-arrow-fill').setAttribute('y2', f1(y));
  $(P + '-arrow-fill').setAttribute('opacity', op.toFixed(3));
  setAttrs($(P + '-comet'), { cy: f1(y), opacity: op.toFixed(3) });
  setAttrs($(P + '-comet-halo'), { cy: f1(y), opacity: (op * 0.22).toFixed(3) });
}

/* ===== 動畫一：單一氣囊的充氣與放鬆 (20 秒循環) ===== */
const RADII = [78.7,82.6,85.8,87.1,85.8,81.3,77.4,81.3,83.9,84.5,83.2,81.3,79.3,76.7,74.1,72.8,74.8,76.7,78.0,79.3,77.4,73.5,70.9,74.1];
function ringPath(off) {
  const pts = RADII.map((r, i) => { const rad = i * 15 * Math.PI / 180; return { x: 180 + (r + off) * Math.cos(rad), y: 180 + (r + off) * Math.sin(rad) }; });
  const n = pts.length; let d = `M ${f1((pts[n-1].x+pts[0].x)/2)} ${f1((pts[n-1].y+pts[0].y)/2)}`;
  for (let i = 0; i < n; i++) { const c = pts[i], nx = pts[(i+1)%n]; d += ` Q ${f1(c.x)} ${f1(c.y)}, ${f1((c.x+nx.x)/2)} ${f1((c.y+nx.y)/2)}`; }
  return d + ' Z';
}
const OUTER_IN = ringPath(34), OUTER_OUT = ringPath(43);
$('a1-ring-outer').setAttribute('d', OUTER_OUT + ' ' + OUTER_IN);
$('a1-shadow').setAttribute('d', OUTER_OUT);
$('a1-tissue-clip-p').setAttribute('d', OUTER_IN);
$('a1-gap').setAttribute('d', OUTER_IN);
$('a1-ring-stitch').setAttribute('d', ringPath(38.5));
$('a1-shell-hi').setAttribute('d', ringPath(42.2));
$('a1-ring-ao').setAttribute('d', OUTER_IN);
// 向內加壓箭頭：立體漸層箭頭（尾端淡、尖端深），帶反光與陰影
const SVGNS = 'http://www.w3.org/2000/svg';
const ARW_BODY = 'M 0 0 L -11 -9 Q -11.8 -8.4 -11.2 -7.4 L -8.6 -3.6 L -24 -2.6 Q -27.2 0 -24 2.6 L -8.6 3.6 L -11.2 7.4 Q -11.8 8.4 -11 9 Z';
const ARW_HI = 'M -1.6 -0.6 L -10.2 -7.6 L -8 -3 L -23.4 -1.9 Q -25 -1 -24.6 0 L -9 -0.2 Z';
const A1_ARROWS = [0,45,90,135,180,225,270,315].map(deg => {
  const g = document.createElementNS(SVGNS, 'g');
  const glow = document.createElementNS(SVGNS, 'path');
  setAttrs(glow, { d: ARW_BODY, fill: '#2aa7ae', opacity: '0', filter: 'url(#a1-arw-glow)' });
  const body = document.createElementNS(SVGNS, 'path');
  setAttrs(body, { d: ARW_BODY, fill: 'url(#a1-arw-g)', stroke: '#0e2a40', 'stroke-opacity': '0.35', 'stroke-width': '0.5', 'stroke-linejoin': 'round', filter: 'url(#a1-arw-sh)' });
  const hi = document.createElementNS(SVGNS, 'path');
  setAttrs(hi, { d: ARW_HI, fill: 'url(#a1-arw-hi)' });
  g.append(glow, body, hi); $('a1-arrows').appendChild(g); return { deg, el: g, glow };
});
const A1_VEINS = $$('#a1-vessels .a1-vein');
const mkA1 = (tag, parent, attrs) => { const e = document.createElementNS(SVGNS, tag); setAttrs(e, attrs); $(parent).appendChild(e); return e; };
const A1_PARTS = Array.from({ length: 9 }, (_, i) => mkA1('circle', 'a1-parts', { r: i % 3 === 0 ? '1.9' : '1.4', cy: '180', fill: 'url(#a1-bub)', opacity: '0' }));
const A1_PUFFS = Array.from({ length: 3 }, () => mkA1('circle', 'a1-puffs', { fill: 'url(#a1-puff-g)', opacity: '0' }));
const A1_RPARTS = Array.from({ length: 16 }, (_, i) => mkA1('circle', 'a1-ring-parts', { r: i % 4 === 0 ? '2.4' : '1.7', fill: 'url(#a1-bub)', opacity: '0' }));
// 管路上的立體箭頭：一串 V 形箭頭沿管路流動（充氣指向氣囊、洩氣指向外）
const CHEV = 'M 0 0 L -6.4 -6.8 Q -6.9 -7.3 -7.6 -7.3 L -10.6 -7.3 Q -11.4 -7.3 -10.9 -6.7 L -4.6 0 L -10.9 6.7 Q -11.4 7.3 -10.6 7.3 L -7.6 7.3 Q -6.9 7.3 -6.4 6.8 Z';
const CHEV_HI = 'M -0.9 -0.4 L -6.6 -6.4 L -10 -6.4 L -4.3 -0.4 Z';
const A1_CHEV = Array.from({ length: 6 }, () => {
  const g = mkA1('g', 'a1-chev', { opacity: '0' });
  const body = document.createElementNS(SVGNS, 'path');
  setAttrs(body, { d: CHEV, stroke: '#0e2a40', 'stroke-opacity': '0.3', 'stroke-width': '0.5', 'stroke-linejoin': 'round', filter: 'url(#a1-arw-sh)' });
  const hi = document.createElementNS(SVGNS, 'path'); setAttrs(hi, { d: CHEV_HI, fill: '#ffffff', opacity: '0.55' });
  g.append(body, hi); return { g, body };
});
const radAt = a => { const d = ((a * 180 / Math.PI) % 360 + 360) % 360, k = d / 15, i0 = Math.floor(k) % 24, i1 = (i0 + 1) % 24, t = k - Math.floor(k); return RADII[i0] * (1 - t) + RADII[i1] * t; };
function drawA1Arrows(innerOff, shift, pulse, outward) {
  A1_ARROWS.forEach(({ deg, el, glow }) => {
    const sr = RADII[Math.round(deg/15) % 24], rad = deg * Math.PI / 180;
    // 充氣／維持：箭頭朝內（加壓）；洩氣：箭頭朝外（壓力釋放），位置同樣落在氣囊帶內
    const tip = outward ? Math.min(sr + innerOff + 27 + shift, sr + 33) : sr + innerOff + 5 - shift;
    const x = 180 + tip * Math.cos(rad), y = 180 + tip * Math.sin(rad);
    el.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${outward ? deg : deg + 180}) scale(0.86)`);
    glow.setAttribute('opacity', (0.15 + (pulse || 0) * 0.35).toFixed(3));
  });
}
const A1_SEGS = [[3, 7.5], [7.5, 12], [12, 16], [16, 20]];
function a1Inf(s) { if (s<3) return 0; if (s<7.5) return ease3((s-3)/4.5); if (s<12) return 1; if (s<16) return 1-ease3((s-12)/4.0); return 0; }
const a1Guide = []; for (let i=0;i<=80;i++) { const s=i/80*20; a1Guide.push(`${f1(48+s/20*312)},${f1(94-a1Inf(s)*66)}`); }
$('a1-curve-guide').setAttribute('points', a1Guide.join(' '));

const S = { a1: { play: true, sec: 0, last: null }, a2: { play: true, sec: 0, last: null }, a3: { play: true, sec: 0, last: null, done: false } };

function renderA1(sec) {
  const inf = a1Inf(sec);
  let ph = 'prep', title = '穿好腿套（還沒充氣）', desc = '腿套包住小腿，氣囊還沒充氣，平貼在小腿上。';
  if (sec < 3) {}
  else if (sec < 7.5) { ph = 'in'; title = '充氣：氣囊慢慢貼緊小腿'; desc = '空氣打進氣囊。腿套外層不會往外撐開，所以氣囊往內鼓，均勻地包住小腿一圈。'; }
  else if (sec < 12) { ph = 'hold'; title = '維持：短暫保持壓力'; desc = '氣囊包著小腿，保持壓力一小段時間，接著就開始洩氣。'; }
  else if (sec < 16) { ph = 'out'; title = '洩氣：壓力鬆開'; desc = '氣囊裡的空氣排出，氣囊退回原位，小腿不再受壓。'; }
  else { ph = 'rest'; title = '放鬆休息，準備下一輪'; desc = '壓力完全鬆開，休息一下，再開始下一輪。'; }
  const pulse = ph === 'hold' && !REDUCE ? 0.5 + 0.5 * Math.sin((sec - 7.5) / 1.5 * Math.PI * 2 - Math.PI / 2) : 0;

  // 側視：氣囊顏色隨壓力加深，外形不向外膨脹
  $('a1-bladder').setAttribute('fill-opacity', (0.16 + inf * 0.34).toFixed(3));
  $('a1-bl-glow').setAttribute('opacity', (inf * (0.12 + pulse * 0.1)).toFixed(3));
  $('a1-vol').setAttribute('opacity', (0.4 + inf * 0.6).toFixed(3));
  // 充飽時稍微鼓過頭再回彈，呈現氣囊被灌飽的彈性
  const over = (ph === 'in' || ph === 'hold') && !REDUCE ? Math.sin(Math.PI * clamp01((sec - 6.6) / 1.6)) * Math.exp(-Math.max(0, sec - 7.4) * 1.2) : 0;
  const bx = 1 + inf * 0.05 + over * 0.025, by = 1 + inf * 0.012 + over * 0.006;
  $('a1-bl-g').setAttribute('transform', `translate(194.2 260) scale(${bx.toFixed(4)} ${by.toFixed(4)}) translate(-194.2 -260)`);
  // 水位式填色：充氣時由下往上漲滿，洩氣時往下退
  const lvlY = 322 - inf * 124;
  setAttrs($('a1-level'), { y: f1(lvlY), height: f1(322 - lvlY), opacity: (inf > 0.01 ? 1 : 0) });
  const lt = $('a1-level-top');
  if (inf > 0.02 && inf < 0.985) {
    const w = Math.sin(sec * 7) * 1.6; lt.setAttribute('d', `M 140 ${f1(lvlY)} Q 170 ${f1(lvlY - w)}, 195 ${f1(lvlY)} T 250 ${f1(lvlY)}`); lt.setAttribute('opacity', '0.9');
  } else lt.setAttribute('opacity', '0');
  const sh = $('a1-shine');
  if ((ph === 'in' || ph === 'out') && !REDUCE) {
    const u = ((ph === 'in' ? sec - 3 : sec - 12) / 1.5) % 1;
    const y = ph === 'in' ? lerp(310, 180, u) : lerp(180, 310, u);
    setAttrs(sh, { y: f1(y), opacity: (0.7 * Math.sin(Math.PI * u) * (ph === 'in' ? 0.4 + inf * 0.6 : 0.4 + inf * 0.6)).toFixed(3) });
  } else sh.setAttribute('opacity', '0');

  // 剖面：氣囊內側向內移動、輕微壓縮軟組織；外層位置固定
  const sc = 1 - inf * 0.022;
  $('a1-tissue').setAttribute('transform', `translate(180 180) scale(${sc.toFixed(4)}) translate(-180 -180)`);
  // 靜脈：受外部壓力時被壓扁，血液被推送回流；放鬆時恢復
  const vr = 1 - inf * 0.76;
  A1_VEINS.forEach(el => setAttrs(el, { ry: (4.5 * vr).toFixed(2), rx: (5.4 + inf * 2.2).toFixed(2) }));
  $('a1-ring-ao').setAttribute('opacity', (0.2 * inf).toFixed(3));
  $('a1-gloss').setAttribute('opacity', (0.1 + 0.26 * inf).toFixed(3));
  const innerOff = 27 - inf * 28.5, inn = ringPath(innerOff);
  setAttrs($('a1-ring-fill'), { d: OUTER_IN + ' ' + inn, 'fill-opacity': (0.22 + inf * 0.78).toFixed(3) });
  $('a1-ring-inner').setAttribute('d', inn);
  $('a1-ring-clip-p').setAttribute('d', OUTER_IN + ' ' + inn);
  $('a1-tissue-edge').setAttribute('d', inn);
  setAttrs($('a1-contact'), { d: inn, opacity: (clamp01((inf - 0.5) / 0.5) * (0.45 + pulse * 0.2)).toFixed(3) });
  const isOut = ph === 'out';
  const aOp = isOut ? clamp01((34 - innerOff - 12) / 10) * clamp01((sec - 12) / 0.5) : clamp01((inf - 0.55) / 0.35);
  if (aOp > 0) drawA1Arrows(innerOff, isOut ? ((sec - 12) * 5) % 4 : pulse * 2.2, pulse, isOut);
  $('a1-arrows').setAttribute('opacity', (aOp * (isOut ? 0.85 : 1)).toFixed(3));
  // 管路氣流：氣泡在透明管內流動（充氣往氣囊、洩氣往外），洩氣時管口排出氣霧；狀態標籤附充氣程度
  const flowing = ph === 'in' || ph === 'out';
  A1_PARTS.forEach((el, i) => {
    if (!flowing) { el.setAttribute('opacity', '0'); return; }
    const u = ((sec * (ph === 'in' ? 0.85 : 1.05)) + i / A1_PARTS.length) % 1;
    const x = ph === 'in' ? 372 - u * 64 : 308 + u * 64;
    setAttrs(el, { cx: f1(x), cy: f1(180 + Math.sin((u * 6 + i) * 2.1) * 0.7), opacity: (Math.sin(Math.PI * u) * (ph === 'in' ? 1 : 0.75)).toFixed(3) });
  });
  A1_PUFFS.forEach((el, j) => {
    if (ph !== 'out') { el.setAttribute('opacity', '0'); return; }
    const v = ((sec * 0.9) + j / A1_PUFFS.length) % 1;
    setAttrs(el, { cx: f1(373 + v * 5), cy: f1(180 + (j - 1) * v * 6), r: f1(1.6 + v * 4.2), opacity: ((1 - v) * 0.7).toFixed(3) });
  });
  $('a1-tube-glow').setAttribute('opacity', ph === 'in' ? '0.32' : ph === 'out' ? '0.16' : '0');
  $('a1-port-glow').setAttribute('opacity', ph === 'in' ? (0.35 + 0.25 * Math.sin(sec * 6)).toFixed(3) : '0');
  // 氣囊環內的氣流：充氣時從管路接頭（右側）分兩路沿著氣囊環流向對側；洩氣時反向流回接頭
  A1_RPARTS.forEach((el, i) => {
    if (!flowing) { el.setAttribute('opacity', '0'); return; }
    const half = i % 2 ? 1 : -1, u = ((sec * 0.55) + Math.floor(i / 2) / (A1_RPARTS.length / 2)) % 1;
    const a = half * Math.PI * (ph === 'in' ? u : 1 - u) * 0.98;
    const mid = (34 + innerOff) / 2 + 0.5, r = radAt(a) + mid;
    setAttrs(el, { cx: f1(180 + r * Math.cos(a)), cy: f1(180 + r * Math.sin(a)), opacity: (Math.sin(Math.PI * u) * (ph === 'in' ? 0.95 : 0.6) * clamp01((34 - innerOff - 4) / 8)).toFixed(3) });
  });
  A1_CHEV.forEach(({ g, body }, k) => {
    if (!flowing) { g.setAttribute('opacity', '0'); return; }
    const u = ((sec * 0.9) + k / A1_CHEV.length) % 1, x0 = 314, x1 = 374;
    const x = ph === 'in' ? x1 - u * (x1 - x0) : x0 + u * (x1 - x0);
    body.setAttribute('fill', ph === 'in' ? 'url(#a1-arw-g)' : 'url(#a1-chev-out)');
    setAttrs(g, { transform: `translate(${f1(ph === 'in' ? x - 11 : x)} 180) rotate(${ph === 'in' ? 180 : 0}) scale(0.78)`, opacity: (Math.sin(Math.PI * u) ** 0.7).toFixed(3) });
  });
  const pill = ph === 'in' || ph === 'hold' || ph === 'out';
  $('a1-air-pill').setAttribute('opacity', pill ? '1' : '0');
  if (pill) {
    const t = ph === 'in' ? '充氣中' : ph === 'hold' ? '維持壓力' : '洩氣中';
    const tx = $('a1-air-txt'); if (tx.textContent !== t) tx.textContent = t;
    tx.setAttribute('fill', ph === 'out' ? '#1f8f9c' : 'var(--sy-primary)');
    $('a1-air-meter').setAttribute('width', (17 * inf).toFixed(2));
  }

  // 節奏曲線
  const pts = [], n = Math.max(2, Math.ceil(sec / 20 * 80));
  for (let i = 0; i <= n; i++) { const s = Math.min(sec, i / n * sec); pts.push(`${f1(48+s/20*312)},${f1(94-a1Inf(s)*66)}`); }
  const cx = 48 + sec / 20 * 312, cy = 94 - inf * 66;
  $('a1-curve-line').setAttribute('points', pts.join(' '));
  $('a1-curve-area').setAttribute('d', `M 48 94 L ${pts.join(' L ')} L ${f1(cx)} 94 Z`);
  setAttrs($('a1-curve-dot'), { cx: f1(cx), cy: f1(cy) });
  setAttrs($('a1-dot-halo'), { cx: f1(cx), cy: f1(cy), r: (8 + pulse * 3).toFixed(2), opacity: (0.12 - pulse * 0.04).toFixed(3) });
  const seg = A1_SEGS.find(s => sec >= s[0] && sec < s[1]);
  if (seg) setAttrs($('a1-band'), { x: f1(48 + seg[0] / 20 * 312), width: f1((seg[1] - seg[0]) / 20 * 312) });
  else $('a1-band').setAttribute('width', '0');

  swapText('a1-text', [['a1-title', title], ['a1-desc', desc]]);
  setSteps('.a1-step', A1_SEGS, sec, false);
}
function a1Toggle() { S.a1.play = !S.a1.play; $('a1-play').textContent = S.a1.play ? '暫停' : '播放'; setLive('a1', S.a1.play); }
function a1Replay() { S.a1.sec = 0; S.a1.play = true; $('a1-play').textContent = '暫停'; setLive('a1', true); renderA1(0); }
function a1Seek(s) { S.a1.play = false; $('a1-play').textContent = '播放'; setLive('a1', false); S.a1.sec = s; renderA1(s); }

/* ===== 動畫二：由下往上的順序梯度加壓 (16 秒循環) ===== */
const A2_SEGS = [[2, 5], [5, 8], [8, 11.5], [11.5, 16]];
const A2_TOP = { l: 0.9, m: 0.7, u: 0.48 };
function a2Vals(s) {
  if (s < 2) return { l: 0, m: 0, u: 0 };
  if (s < 5) return { l: ease3((s-2)/2.2), m: 0, u: 0 };
  if (s < 8) return { l: 1, m: ease3((s-5)/2.2), u: 0 };
  if (s < 11.5) return { l: 1, m: 1, u: ease3((s-8)/2.2) };
  if (s < 14.2) { const d = 1 - ease3((s-11.5)/2.1); return { l: d, m: d, u: d }; }
  return { l: 0, m: 0, u: 0 };
}
function stIn(x) { return x < 0.995 ? '充氣中' : '維持壓力'; }
function renderA2(sec) {
  const v = a2Vals(sec);
  let badge = '準備開始', title = '三段氣囊都還沒充氣', desc = '腿套包住膝蓋下方到腳踝上方的小腿，三段氣囊都是放鬆的。';
  let st = { l: '放鬆', m: '放鬆', u: '放鬆' }, active = null, shine = null, shineT = 0, down = false, cometY = 352, cometOp = 0;
  if (sec < 2) {}
  else if (sec < 5) {
    badge = 'STEP 01｜下段先充氣'; title = '下段先充氣';
    desc = '最靠近腳踝的下段先充氣，壓力最高；充好後保持住，不會先鬆開。';
    st.l = stIn(v.l); active = v.l < 0.995 ? 'l' : null; shine = BANDS.l; shineT = (sec - 2) / 1.1; cometY = lerp(352, 337, v.l); cometOp = 1;
  } else if (sec < 8) {
    badge = 'STEP 02｜中段接力充氣'; title = '接著換中段，下段保持壓力';
    desc = '中段充氣到中等壓力；這時下段仍然保持壓力。';
    st.l = '維持壓力'; st.m = stIn(v.m); active = v.m < 0.995 ? 'm' : null; shine = BANDS.m; shineT = (sec - 5) / 1.1; cometY = lerp(337, 272, v.m); cometOp = 1;
  } else if (sec < 11.5) {
    badge = 'STEP 03｜上段充氣'; title = '最後是上段：下緊、上鬆';
    desc = '上段充氣到較低的壓力；下段和中段仍保持壓力，形成下緊上鬆。';
    st.l = '維持壓力'; st.m = '維持壓力'; st.u = stIn(v.u); active = v.u < 0.995 ? 'u' : null; shine = BANDS.u; shineT = (sec - 8) / 1.1; cometY = lerp(272, 202, v.u); cometOp = 1;
  } else if (sec < 14.2) {
    badge = 'STEP 04｜三段一起洩氣'; title = '三段一起洩氣';
    desc = '三段都充好後，一起洩氣放鬆，不是一段一段分開鬆。';
    st = { l: '洩氣中', m: '洩氣中', u: '洩氣中' }; cometY = 202; cometOp = v.l; shine = [166, 370]; shineT = (sec - 11.5) / 1.4; down = true;
  } else {
    badge = '放鬆休息'; title = '完全放鬆，休息一下';
    desc = '三段氣囊都鬆開；休息結束後，再從下段開始下一輪。';
  }
  if (shine && shineT >= 2 && !down) shine = null; // 光澤只在充氣初段掃過兩次
  paintLeg('a2', v, { active, shineBand: shine, shineT, shineDown: down });
  setStatus('a2', st);
  setComet('a2', cometY, cometOp);

  const n = Math.max(2, Math.ceil(sec / 16 * 80)), pL = [], pM = [], pU = [];
  for (let i = 0; i <= n; i++) { const s = Math.min(sec, i / n * sec), g = a2Vals(s), x = f1(52 + s / 16 * 312); pL.push(`${x},${f1(194-g.l*A2_TOP.l*160)}`); pM.push(`${x},${f1(194-g.m*A2_TOP.m*160)}`); pU.push(`${x},${f1(194-g.u*A2_TOP.u*160)}`); }
  $('a2-line-l').setAttribute('points', pL.join(' '));
  $('a2-line-m').setAttribute('points', pM.join(' '));
  $('a2-line-u').setAttribute('points', pU.join(' '));
  const cx = f1(52 + sec / 16 * 312), dotsOn = sec >= 2 && sec < 14.2;
  ['l', 'm', 'u'].forEach(k => { const d = $('a2-dot-' + k); show(d, dotsOn && (v[k] > 0.001 || k === 'l')); setAttrs(d, { cx, cy: f1(194 - v[k] * A2_TOP[k] * 160) }); });
  const seg = A2_SEGS.find(s => sec >= s[0] && sec < s[1]);
  if (seg) setAttrs($('a2-band'), { x: f1(52 + seg[0] / 16 * 312), width: f1((Math.min(seg[1], 14.2) - seg[0]) / 16 * 312) });
  else $('a2-band').setAttribute('width', '0');

  swapText('a2-text', [['a2-badge', badge], ['a2-title', title], ['a2-desc', desc]]);
  setSteps('.a2-step', A2_SEGS, sec, false);
}
function a2Toggle() { S.a2.play = !S.a2.play; $('a2-play').textContent = S.a2.play ? '暫停' : '播放'; setLive('a2', S.a2.play); }
function a2Replay() { S.a2.sec = 0; S.a2.play = true; $('a2-play').textContent = '暫停'; setLive('a2', true); renderA2(0); }
function a2Seek(s) { S.a2.play = false; $('a2-play').textContent = '播放'; setLive('a2', false); S.a2.sec = s; renderA2(s); }

/* ===== 動畫三：靜脈回填時間測量 (20 秒，播放一次) ===== */
const A3_SEGS = [[0, 3.2], [3.2, 9.8], [9.8, 12], [12, 18.2], [18.2, 20.01]];
const LOCK_T = 8.0, VP_LOCK = (LOCK_T - 3.2) / 6.6 * 0.8, LOCK_X = 56 + VP_LOCK * 306;
function vrdVal(t) {   // 中段氣囊感測到的壓力：緩升後趨於平穩，放氣時下降
  if (t <= 0.8) { const u = clamp01(t / 0.8); return 0.16 + ((1 - Math.exp(-4.2*u)) / (1 - Math.exp(-4.2))) * 0.62; }
  return 0.78 * (1 - ease3((t - 0.8) / 0.2));
}
const vrdY = t => 186 - vrdVal(t) * 144;
const VEIN_LOW = 0.14, VEIN_HIGH = 0.72;
function renderA3(sec) {
  let v = { l: 0, m: 0, u: 0 }, sense = false, mode = 'prep', badge = '', title = '', desc = '';
  let st = { l: '放鬆', m: '放鬆', u: '放鬆' }, active = null, shine = null, shineT = 0, down = false, cometY = 352, cometOp = 0, vein = VEIN_HIGH;
  if (sec < 3.2) {
    const p = clamp01(sec / 2.2), d = ease3(p); sense = p >= 0.88;
    v = { l: 1 - d, u: 1 - d, m: sense ? 0 : 1 - d }; mode = 'prep';
    st = { l: p < 1 ? '洩氣中' : '放鬆', m: '洩氣中', u: p < 1 ? '洩氣中' : '放鬆' };
    if (p < 1) { shine = [166, 370]; shineT = sec / 1.1; down = true; }
    vein = VEIN_LOW;
    badge = 'STEP 01｜第一輪結束・一起放氣'; title = '第一輪壓完，中段氣囊輕輕貼著小腿';
    desc = '每次開機壓完第一輪後，三段氣囊一起放氣。上段和下段完全鬆開；中段只留一點點氣，剛好貼著小腿（不加壓），準備量測。';
  } else if (sec < 9.8) {
    sense = true; mode = 'vrd'; const locked = sec >= LOCK_T;
    const vp = clamp01((sec - 3.2) / 6.6) * 0.8;
    vein = lerp(VEIN_LOW, VEIN_HIGH, clamp01((vrdVal(vp) - 0.16) / 0.62));
    badge = 'STEP 02｜自動量測休息時間';
    title = locked ? '穩定了，記下這次的時間' : '血液慢慢流回小腿，中段氣囊感覺得到';
    desc = locked
      ? '當變化停下來、保持穩定，機器就知道血液已經流回來了，並記下從放氣到現在花了多久。如果一直沒有穩定，到了設定的時間上限也會結束量測。'
      : '氣囊鬆開後，血液會自然流回小腿，小腿微微變飽滿，輕輕推到貼著的中段氣囊。機器就靠這個細微變化來觀察。';
  } else if (sec < 12.0) {
    const rel = clamp01((sec - 9.8) / 1.4); sense = rel < 0.45; mode = 'vrd';
    if (!sense) st.m = rel < 1 ? '洩氣中' : '放鬆';
    badge = 'STEP 03｜記好了・中段完全放氣'; title = '記下時間後，中段氣囊完全鬆開';
    desc = '量完後，中段氣囊馬上把氣放掉，休息時不會一直貼著小腿。剛剛量到的時間，就是之後每一輪的休息時間。';
  } else if (sec < 18.2) {
    mode = 'cycles';
    badge = 'STEP 04｜照這個時間休息・規律重複'; title = '之後每一輪都休息同樣久，不再重新量';
    desc = '之後每一輪照原本的壓力由下往上加壓，三段充好後一起放氣；休息的時間和剛剛量到的一樣長，再開始下一輪。';
    const loc = sec - 12.0;
    if (loc < 1.2) { v.l = ease3(loc / 1.2); st.l = '充氣中'; active = 'l'; shine = BANDS.l; shineT = loc / 0.6; cometY = lerp(352, 337, v.l); cometOp = 1; }
    else if (loc < 2.4) { v.l = 1; v.m = ease3((loc - 1.2) / 1.2); st.l = '維持壓力'; st.m = '充氣中'; active = 'm'; shine = BANDS.m; shineT = (loc - 1.2) / 0.6; cometY = lerp(337, 272, v.m); cometOp = 1; }
    else if (loc < 3.4) { v.l = 1; v.m = 1; v.u = ease3((loc - 2.4) / 1.0); st = { l: '維持壓力', m: '維持壓力', u: '充氣中' }; active = 'u'; shine = BANDS.u; shineT = (loc - 2.4) / 0.5; cometY = lerp(272, 202, v.u); cometOp = 1; }
    else if (loc < 3.6) { v = { l: 1, m: 1, u: 1 }; st = { l: '維持壓力', m: '維持壓力', u: '維持壓力' }; cometY = 202; cometOp = 1; }
    else if (loc < 4.7) { const d = 1 - ease3((loc - 3.6) / 1.0); v = { l: d, m: d, u: d }; st = { l: '洩氣中', m: '洩氣中', u: '洩氣中' }; cometY = 202; cometOp = d; }
    if (shine && shineT >= 2) shine = null;
    vein = loc < 3.6 ? lerp(VEIN_HIGH, VEIN_LOW, (v.l + v.m + v.u) / 3) : lerp(VEIN_LOW, VEIN_HIGH, ease3((loc - 3.6) / 2.6));
    const blocks = $$('.a3-cb');
    blocks.forEach((b, i) => { b.classList.toggle('is-past', i < 2); b.classList.toggle('is-now', (i === 2 && loc < 4.7) || (i === 3 && loc >= 4.7)); });
  } else {
    mode = 'overview'; badge = '重點整理'; title = '每次開機量一次，自動安排休息時間';
    desc = '量測的目的只有一個：決定每壓完一輪要休息多久。每次開機只在第一輪後量一次，不會改變各段氣囊的壓力。';
  }
  if (mode !== 'cycles') $$('.a3-cb').forEach(b => { b.classList.remove('is-past'); b.classList.remove('is-now'); });

  paintLeg('a3', v, { sense, active, shineBand: shine, shineT, shineDown: down });
  setStatus('a3', st);
  setComet('a3', cometY, cometOp);
  $('a3-vein').setAttribute('stroke-opacity', vein.toFixed(3));

  // 病患版的簡單步驟面板（取代曲線圖）
  const simOn = mode === 'prep' || mode === 'vrd', stage = sec < 3.2 ? 0 : sec < LOCK_T ? 1 : 2;
  $('a3-simple').classList.toggle('hidden', !simOn);
  if (simOn) {
    $$('#a3-simple .a3-row').forEach((r, i) => { r.classList.toggle('is-now', i === stage); r.classList.toggle('is-done', i < stage); });
    $('a3-bar-fill').style.width = (sec < 3.2 ? 0 : clamp01((sec - 3.2) / (LOCK_T - 3.2)) * 100).toFixed(1) + '%';
    const t3 = sec < 9.8 ? '記下這次花了多久，當作之後的休息時間' : '中段氣囊完全鬆開，開始休息';
    const r3 = $('a3-row3-s'); if (r3.textContent !== t3) r3.textContent = t3;
  }
  $('a3-svg-prep').classList.toggle('hidden', mode !== 'prep');
  $('a3-svg-vrd').classList.toggle('hidden', mode !== 'vrd');
  $('a3-panel-cyc').classList.toggle('hidden', mode !== 'cycles' && mode !== 'overview');
  $('a3-comp-box').classList.toggle('hidden', mode !== 'overview');
  $('a3-cyc-note').classList.toggle('hidden', mode === 'overview');

  if (mode === 'prep') {
    const prog = clamp01(sec / 3.2), n = Math.max(2, Math.ceil(prog * 50)), pL = [], pM = [], pU = [];
    const yL = t => 192 - 0.9 * (1 - dP(t)) * 156, yM = t => 192 - (0.16 + 0.56 * (1 - dP(t))) * 156, yU = t => 192 - 0.52 * (1 - dP(t)) * 156;
    function dP(t) { return t < 0.16 ? 0 : ease3(clamp01((t - 0.16) / 0.56)); }
    for (let i = 0; i <= n; i++) { const t = Math.min(prog, i / n * prog), x = f1(56 + t * 306); pL.push(`${x},${f1(yL(t))}`); pM.push(`${x},${f1(yM(t))}`); pU.push(`${x},${f1(yU(t))}`); }
    $('a3-prep-l').setAttribute('points', pL.join(' '));
    $('a3-prep-m').setAttribute('points', pM.join(' '));
    $('a3-prep-u').setAttribute('points', pU.join(' '));
    const cx = f1(56 + prog * 306);
    setAttrs($('a3-pdot-l'), { cx, cy: f1(yL(prog)) }); setAttrs($('a3-pdot-m'), { cx, cy: f1(yM(prog)) }); setAttrs($('a3-pdot-u'), { cx, cy: f1(yU(prog)) });
    show($('a3-prep-tag'), prog >= 0.72);
  } else if (mode === 'vrd') {
    const vp = sec < 9.8 ? clamp01((sec - 3.2) / 6.6) * 0.8 : 0.8 + clamp01((sec - 9.8) / 1.4) * 0.2;
    const n = Math.max(2, Math.ceil(vp * 70)), pts = [];
    for (let i = 0; i <= n; i++) { const t = Math.min(vp, i / n * vp); pts.push(`${f1(56 + t * 306)},${f1(vrdY(t))}`); }
    const cx = 56 + vp * 306, cy = vrdY(vp);
    $('a3-vrd-line').setAttribute('points', pts.join(' '));
    $('a3-vrd-area').setAttribute('d', `M 56 186 L ${pts.join(' L ')} L ${f1(cx)} 186 Z`);
    setAttrs($('a3-vrd-dot'), { cx: f1(cx), cy: f1(cy) });
    const breath = REDUCE ? 0 : 0.5 + 0.5 * Math.sin(sec * Math.PI * 1.6);
    setAttrs($('a3-vrd-halo'), { cx: f1(cx), cy: f1(cy), r: (8 + breath * 2.5).toFixed(2) });
    // 觀察窗：框住最近一段曲線，框的高度 = 這段期間的變化幅度；變化趨緩時框逐漸收窄，判定平穩後固定下來
    const locked = sec >= LOCK_T, winOn = sec < 9.8 && vp > 0.1;
    show($('a3-win'), winOn); show($('a3-win-lbl'), winOn);
    if (winOn) {
      const we = locked ? VP_LOCK : vp, ws = Math.max(0, we - 0.16);
      let mn = 1, mx = 0; for (let k = 0; k <= 12; k++) { const val = vrdVal(ws + (we - ws) * k / 12); mn = Math.min(mn, val); mx = Math.max(mx, val); }
      const y1 = 186 - mx * 144 - 4, y2 = 186 - mn * 144 + 4, x1 = 56 + ws * 306, x2 = 56 + we * 306 + 3;
      setAttrs($('a3-win'), { x: f1(x1), y: f1(y1), width: f1(x2 - x1), height: f1(y2 - y1), stroke: locked ? 'var(--sy-primary)' : 'var(--sy-accent)', 'fill-opacity': locked ? '0.12' : '0.06', 'stroke-dasharray': locked ? '' : '3 2' });
      const lbl = $('a3-win-lbl'); setAttrs(lbl, { x: f1((x1 + x2) / 2), y: f1(locked ? y2 + 13 : y1 - 6), fill: locked ? 'var(--sy-primary)' : 'var(--sy-accent)' });
      const lt = locked ? '已經穩定' : '觀察是否穩定'; if (lbl.textContent !== lt) lbl.textContent = lt;
    }
    show($('a3-vrd-lock'), locked);
    if (locked) {
      setAttrs($('a3-lock-v'), { x1: f1(LOCK_X), x2: f1(LOCK_X) });
      $('a3-lock-span').setAttribute('x2', f1(LOCK_X - 1));
      $('a3-lock-cap').setAttribute('d', `M 57 44 L 57 52 M ${f1(LOCK_X)} 44 L ${f1(LOCK_X)} 52`);
      const mid = (56 + LOCK_X) / 2; $('a3-lock-rect').setAttribute('x', f1(mid - 79)); $('a3-lock-txt').setAttribute('x', f1(mid));
      setAttrs($('a3-lock-pt'), { cx: f1(LOCK_X), cy: f1(vrdY(VP_LOCK)) });
    }
    show($('a3-vrd-rel'), sec >= 9.8);
  } else {
    const cp = mode === 'overview' ? 1 : clamp01((sec - 12.0) / 6.2);
    $('a3-cyc-bar').style.width = (cp * 100).toFixed(1) + '%';
  }
  swapText('a3-text', [['a3-badge', badge], ['a3-title', title], ['a3-desc', desc]]);
  $('a3-done-tag').classList.toggle('hidden', !S.a3.done);
  $('a3-play').classList.toggle('hidden', S.a3.done);
  $('a3-replay').classList.toggle('sy-primary-bg', S.a3.done);
  setSteps('.a3-step', A3_SEGS, sec, mode === 'overview');
}
function a3Toggle() { S.a3.play = !S.a3.play; $('a3-play').textContent = S.a3.play ? '暫停' : '播放'; setLive('a3', S.a3.play); }
function a3Replay() { S.a3.done = false; S.a3.sec = 0; S.a3.play = true; $('a3-play').textContent = '暫停'; setLive('a3', true); renderA3(0); }
function a3Seek(s) { S.a3.done = s >= 20; S.a3.play = false; $('a3-play').textContent = '播放'; setLive('a3', false); S.a3.sec = s; renderA3(s); }

/* ===== 播放控制：只在捲到畫面中段時推進，看不到的動畫不重繪 ===== */
const inView = { a1: false, a2: false, a3: false };
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { inView[e.target.dataset.anim] = e.isIntersecting; });
  }, { rootMargin: '-20% 0px -20% 0px', threshold: 0 });
  ['a1', 'a2', 'a3'].forEach(k => { const fig = $(k + '-play').closest('figure'); fig.dataset.anim = k; io.observe(fig); });
} else { inView.a1 = inView.a2 = inView.a3 = true; }

const LOOP = { a1: 20, a2: 16 }, RENDER = { a1: renderA1, a2: renderA2, a3: renderA3 };
function tick(ts) {
  ['a1', 'a2'].forEach(k => {
    const st = S[k];
    if (st.play && inView[k]) { if (st.last !== null) st.sec = (st.sec + Math.min(ts - st.last, 100) / 1000) % LOOP[k]; st.last = ts; RENDER[k](st.sec); } else st.last = null;
  });
  const a3 = S.a3;
  if (a3.play && !a3.done && inView.a3) {
    if (a3.last !== null) { a3.sec += Math.min(ts - a3.last, 100) / 1000 * (a3.sec >= 18.2 ? 0.3 : a3.sec >= 12 ? 0.45 : 1); if (a3.sec >= 20) { a3.sec = 20; a3.done = true; a3.play = false; setLive('a3', false); } }
    a3.last = ts; renderA3(a3.sec);
  } else a3.last = null;
  requestAnimationFrame(tick);
}
// 系統設定「減少動態效果」的使用者：不自動播放，停在代表性畫面
// 捲動到畫面中就自動從頭播放；系統開啟「減少動態效果」時只顯示代表畫面
if (REDUCE) { a1Seek(9.6); a2Seek(10.2); a3Seek(0); } else { renderA1(0); renderA2(0); renderA3(0); }
requestAnimationFrame(tick);
