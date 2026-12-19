// Plays the help guides: the pointer moves, the picture comes closer, a click, the next step. Once, then it stops.
document.querySelectorAll('.guide').forEach(g => {
  const stage = g.querySelector('.stage'), cam = g.querySelector('.cam'), img = g.querySelector('img'), ring = g.querySelector('.ring'), tap = g.querySelector('.tap'), ptr = g.querySelector('.ptr'), play = g.querySelector('.play');
  const steps = [...g.querySelectorAll('li button')], still = matchMedia('(prefers-reduced-motion: reduce)'), dark = matchMedia('(prefers-color-scheme: dark)'), base = img.src.replace(/[^/]+$/, '');
  const calm = () => still.matches, wait = (t, f) => { clearTimeout(g.t); g.t = setTimeout(f, t) }; let at = 0, on = false, zoom = [1, 490, 320], started = false;
  const file = b => base + b.dataset.p + (dark.matches ? '-dark' : '') + '.png';
  const place = () => { const k = stage.clientWidth / 980, [z, x, y] = zoom, c = (v, s) => Math.min(0, Math.max(s * (1 - z), s / 2 - v * z)); cam.style.transform = `scale(${k}) translate(${c(x, 980)}px,${c(y, 640)}px) scale(${z})` };
  const label = t => play.textContent = t, stop = () => { on = false; clearTimeout(g.t); label(at == steps.length - 1 ? 'Play again' : 'Play') };
  const next = t => on && wait(t, () => at < steps.length - 1 ? show(at + 1) : stop());
  function show(n) {
    at = n; const b = steps[n], a = b.dataset.a && b.dataset.a.split(',').map(Number), read = 1100 + b.textContent.length * 50, m = calm() ? '0s' : '.8s';
    steps.forEach(s => s === b ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current')); img.onerror = () => { img.onerror = null; img.src = base + b.dataset.p + '.png' }; img.src = file(b); if (steps[n + 1]) new Image().src = file(steps[n + 1]);
    ring.style.opacity = 0; cam.style.transition = `transform ${m} cubic-bezier(.65,0,.35,1)`; ptr.style.transition = `transform ${m} cubic-bezier(.65,0,.35,1), opacity .2s`;
    if (!a) { zoom = [1, 490, 320]; place(); ptr.style.opacity = 0; return next(1200 + read) }
    const [l, t, w, h] = a, px = l + Math.min(w * .6, 120), py = t + Math.min(h * .6, 60); zoom = [Math.max(1, Math.min(1.5, 784 / w, 512 / h)), l + w / 2, t + h / 2]; place();
    Object.assign(ring.style, { left: l - 6 + 'px', top: t - 6 + 'px', width: w + 8 + 'px', height: h + 8 + 'px' }); if (calm()) { ring.style.opacity = 1; return }
    const look = 'l' in b.dataset; ptr.style.opacity = look ? 0 : 1; ptr.style.transform = `translate(${px}px,${py}px)`;
    wait(800, () => { ring.style.opacity = 1; wait(on ? read : 300, () => { if (!look) { tap.style.left = px - 22 + 'px'; tap.style.top = py - 22 + 'px'; tap.animate([{ opacity: .55, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1.3)' }], 500) } next(550) }) })
  }
  const go = () => { on = true; label('Pause'); show(at == steps.length - 1 ? 0 : started ? at + 1 : 0); started = true };
  steps.forEach((b, i) => b.onclick = () => { stop(); started = true; show(i); label(i == steps.length - 1 ? 'Play again' : 'Play') }); play.onclick = () => on ? stop() : go(); ptr.style.transform = 'translate(490px,320px)'; place(); new ResizeObserver(() => { cam.style.transition = 'none'; place() }).observe(stage); dark.onchange = () => img.src = file(steps[at]);
  if (calm()) { show(0); stop() } else { label('Play'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (!started) go() } }, { threshold: .5 }).observe(stage) }
});
