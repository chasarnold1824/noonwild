// Scroll-driven route map: the camera flies between stops while each leg of the route draws itself.
type Day = { leg: string; cam: [number, number, number, number] };
const days: Day[] = JSON.parse(document.getElementById('route-days')!.textContent!);
const root = document.getElementById('route')!;
const stage = root.querySelector<HTMLElement>('.route-stage')!, cam = root.querySelector<HTMLElement>('.route-cam')!;
const steps = Array.from(root.querySelectorAll<HTMLElement>('.step')), rail = Array.from(root.querySelectorAll<HTMLElement>('.route-rail li'));
const legs = new Map(Array.from(root.querySelectorAll<SVGGElement>('.leg')).map(g => [g.dataset.leg!, g.querySelector<SVGPathElement>('.draw')!]));
const marks = Array.from(root.querySelectorAll<SVGGElement>('.mark')), you = root.querySelector<SVGGElement>('.you')!;
const lens = new Map(Array.from(legs, ([k, p]) => [k, p.getTotalLength()]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 3840, H = 2160, OVER: Day['cam'] = [1900, 1090, 1.04, 0];
const cams = [OVER, ...days.map(d => d.cam)];
const ease = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
let cur = [...OVER] as number[], prog = 0, first = true;

function target() {
  // progress 0..n: which step's centre has reached the middle of the screen
  const mid = innerHeight * .5; let p = 0;
  const c = steps.map(s => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
  if (c[0] >= mid) return 0;
  for (let i = 0; i < c.length - 1; i++) if (c[i] < mid) p = i + clamp((mid - c[i]) / (c[i + 1] - c[i]));
  return p;
}
function frame() {
  const r = root.getBoundingClientRect();
  if (r.bottom > -200 && r.top < innerHeight + 200) {
    const t = target(); prog = first || reduce ? t : prog + (t - prog) * .16; first = false;
    const i = Math.min(Math.floor(prog), cams.length - 1), j = Math.min(i + 1, cams.length - 1), f = ease(clamp((prog - i) / .85));
    // pull back a little in the middle of each move, so it reads as a flight rather than a slide
    const hop = Math.sin(f * Math.PI) * (i === j ? 0 : .16), a = cams[i], b = cams[j];
    cur = [0, 1, 2, 3].map(k => a[k] + (b[k] - a[k]) * f); cur[2] *= 1 - hop;
    const vw = stage.clientWidth, vh = stage.clientHeight, narrow = vw < 900;
    const base = Math.max(vw / W, vh / H), z = base * Math.max(1.01, cur[2] * (narrow ? .58 : 1));
    const ox = narrow ? .5 : .66, oy = narrow ? .36 : .5;       // keep the subject clear of the card
    const halfW = vw / z, halfH = vh / z, slack = cur[3] ? .0 : 0;
    const x = clamp(cur[0], halfW * ox - slack, W - halfW * (1 - ox)), y = clamp(cur[1], halfH * oy, H - halfH * (1 - oy));
    cam.style.transformOrigin = `${x}px ${y}px`;
    cam.style.transform = `translate(${vw * ox - x}px, ${vh * oy - y}px) rotateX(${cur[3]}deg) scale(${z})`;
    root.style.setProperty('--mk', String(narrow ? 1.35 : clamp(1.9 / cur[2], .62, 1.5)));
    let head: DOMPoint | null = null, moving = false; const done = new Set<string>();
    days.forEach((d, n) => {
      const q = clamp((prog - n - .12) / .8), L = d.leg.length; if (!L) return;
      const total = [...d.leg].reduce((s, k) => s + lens.get(k)!, 0); let at = ease(q) * total;
      for (const k of d.leg) {
        const len = lens.get(k)!, v = clamp(at / len); at -= len;
        const p = legs.get(k)!; p.style.strokeDashoffset = String(1 - v); p.style.opacity = v > 0 ? '1' : '0';
        if (v > .985) done.add(k); if (v > 0) { head = p.getPointAtLength(v * len); moving = q < .97; }
      }
    });
    marks.forEach(m => m.classList.toggle('on', !m.dataset.at || done.has(m.dataset.at)));
    if (head && moving) { you.setAttribute('transform', `translate(${(head as DOMPoint).x} ${(head as DOMPoint).y})`); you.classList.add('on'); } else you.classList.remove('on');
    const on = Math.round(prog) - 1; rail.forEach((l, n) => { l.classList.toggle('on', n === on); l.classList.toggle('past', n < on); });
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Snow: three depths, light wind, only while on screen.
if (!reduce) document.querySelectorAll<HTMLCanvasElement>('.snow').forEach(cv => {
  const g = cv.getContext('2d')!, over = !!cv.closest('.route'); let w = 0, h = 0, on = false, last = 0;
  const fl = Array.from({ length: over ? 90 : 190 }, () => ({ x: Math.random(), y: Math.random(), d: .35 + Math.random() ** 2 * .65, s: Math.random() * 6.3 }));
  const size = () => { const k = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * k; cv.height = h * k; g.setTransform(k, 0, 0, k, 0, 0); };
  new ResizeObserver(size).observe(cv); new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  const tick = (t: number) => {
    const dt = Math.min(50, t - last) / 1000; last = t;
    if (on) { g.clearRect(0, 0, w, h); for (const f of fl) {
      f.y += f.d * .11 * dt; f.x += (f.d * .022 + Math.sin(t / 1600 + f.s) * .006) * dt;
      if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } if (f.x > 1.02) f.x = -.02;
      g.globalAlpha = (over ? .7 : .85) * f.d; g.fillStyle = '#fff'; g.beginPath(); g.arc(f.x * w, f.y * h, f.d * (over ? 2.4 : 3), 0, 7); g.fill();
    } }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
