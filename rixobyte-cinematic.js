/* Rixobyte cinematic layer: smoothed scroll-linked motion, no scroll hijacking.
   One rAF loop that only runs while the page is moving. Content stays visible without JS. */
(() => {
  'use strict';
  if (document.body.dataset.page !== 'home') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;
  root.classList.add('rx-on');
  const $$ = (s) => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const vh = () => innerHeight;
  const bigScreen = () => innerWidth >= 900;

  /* Progress bar */
  const bar = document.createElement('div');
  bar.className = 'rx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  /* Marquee band after the hero */
  let marquee = null, track = null, rowW = 1200;
  const hero = document.querySelector('.hero');
  if (hero) {
    const words = ['Webdesign', 'Development', 'Redesign', 'Websites', 'Rixobyte'];
    const rowHtml = '<div class="rx-row">' + words.map((w) => '<span>' + w + '</span><b>✦</b>').join('') + '</div>';
    marquee = document.createElement('div');
    marquee.className = 'rx-marquee';
    marquee.setAttribute('aria-hidden', 'true');
    marquee.innerHTML = '<div class="rx-marquee-track"><div class="rx-marquee-inner">' + rowHtml.repeat(5) + '</div></div>';
    hero.after(marquee);
    track = marquee.firstElementChild;
    const measure = () => {
      const row = marquee.querySelector('.rx-row');
      if (!row) return;
      rowW = row.getBoundingClientRect().width || 1200;
      marquee.style.setProperty('--rx-w', rowW + 'px');
    };
    measure();
    addEventListener('resize', measure);
    document.fonts && document.fonts.ready.then(measure);
  }

  /* Scroll-filled headlines */
  const scrub = $$('.section-intro h2, .agreements h2, .maker h2, .faq h2, .contact h2').map((el) => {
    const c = getComputedStyle(el).color;
    el.style.setProperty('--rx-c', c);
    el.style.setProperty('--rx-dim', 'color-mix(in srgb, ' + c + ' 20%, transparent)');
    el.classList.add('rx-scrub');
    return el;
  });

  /* Scroll-linked project cards */
  const projects = $$('.project').map((el) => ({ el, win: el.querySelector('.site-window') }));

  /* Hero parallax */
  const heroMain = document.querySelector('.hero-main');
  const heroVideo = document.querySelector('.hero .real-wallpaper-media video');

  /* Generic reveals for everything else below the fold */
  const revealSelectors = [
    '.projects .section-intro', '.services .services-heading', '.services .service-row', '.process .section-intro', '.process .process-list > li',
    '.agreements .section-intro', '.agreements .agreement-card', '.agreements .agreements-note', '.maker .maker-symbol', '.maker .maker-copy',
    '.faq .faq-intro', '.faq .faq-list', '.contact .contact-copy', '.contact .quote-form',
    '.site-footer .rix-footer-intro', '.site-footer .rix-footer-col', '.site-footer .rix-footer-base'
  ];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('rx-in');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    let n = 0;
    for (const el of $$(revealSelectors.join(','))) {
      if (el.getBoundingClientRect().top < vh() * 1.04) continue;
      el.classList.add('rx-hide');
      el.style.setProperty('--rx-d', (n++ % 4) * 70 + 'ms');
      io.observe(el);
    }
  }

  /* Magnetic buttons */
  if (matchMedia('(pointer: fine)').matches) {
    for (const b of $$('.button')) {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / r.width;
        const y = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.setProperty('--rx-mx', (x * 12).toFixed(1) + 'px');
        b.style.setProperty('--rx-my', (y * 10).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', () => {
        b.style.removeProperty('--rx-mx');
        b.style.removeProperty('--rx-my');
      });
    }
  }

  /* Render loop: lerps toward the real scroll position for silky motion */
  let cur = scrollY, raf = 0;
  function render() {
    const target = scrollY;
    cur += (target - cur) * 0.12;
    if (Math.abs(target - cur) < 0.15) cur = target;
    const lag = target - cur; // rects are measured at the real scroll; shift them to the smoothed one
    const H = vh();
    const max = Math.max(1, root.scrollHeight - H);

    bar.style.transform = 'scaleX(' + clamp(cur / max).toFixed(4) + ')';

    if (track) {
      const off = (cur * 0.45) % rowW;
      track.style.transform = 'translate3d(' + (-off).toFixed(1) + 'px,0,0)';
    }

    if (heroMain && cur < H * 1.3) {
      const p = clamp(cur / (H * 0.9));
      heroMain.style.transform = 'translate3d(0,' + (cur * 0.22).toFixed(1) + 'px,0)';
      heroMain.style.opacity = (1 - p * 0.9).toFixed(3);
      if (heroVideo) heroVideo.style.transform = 'scale(' + (1 + p * 0.14).toFixed(4) + ') translateZ(0)';
    }

    for (const el of scrub) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > H + 50) continue;
      const top = r.top + lag;
      const p = clamp((H * 0.92 - top) / (H * 0.5));
      el.style.setProperty('--rx-p', p.toFixed(3));
    }

    for (const { el, win } of projects) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > H + 80) continue;
      const top = r.top + lag;
      const t = clamp((H - top) / (H * 0.62));
      const e = ease(t);
      if (t >= 1 && !win) { el.style.translate = ''; el.style.scale = ''; el.style.opacity = ''; }
      else {
        el.style.translate = '0 ' + ((1 - e) * 64).toFixed(1) + 'px';
        el.style.scale = (0.9 + 0.1 * e).toFixed(4);
        el.style.opacity = (0.15 + 0.85 * e).toFixed(3);
      }
      if (win) {
        const mid = clamp((H - top) / (H + r.height));
        win.style.translate = '0 ' + ((0.5 - mid) * 36).toFixed(1) + 'px';
      }
    }

    raf = cur !== target ? requestAnimationFrame(render) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  render();
})();
