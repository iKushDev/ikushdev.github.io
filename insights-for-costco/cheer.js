// Insights for Costco: the little thank-you on "Chip in", "Rate us", "Report a bug", "Privacy" and "Follow us".
// Shared by the app (search.html) and the on-page card (costco-notes.js, inside its shadow root).
// run(link, { layer, open }): the button squishes, a colour fill sweeps across, its icon pops with a ring and
// sparks, hearts / stars / sparkles burst out and drift up, the label rolls to a thank-you, then open() runs.
(() => {
  if (window.criCheer) return;
  const CHEERS = {
    love: { cls: 'loving', icon: '.heart', glyph: '\u2665', ring: '#ff6b8b', sparks: ['#ff6b8b', '#ffd166'], colors: ['#ff3b5c', '#ff6b8b', '#ff8fab', '#f43f5e', '#ffb3c6', '#ffffff'] },
    star: { cls: 'starring', icon: '.star', glyph: '\u2605', ring: '#fbbf24', sparks: ['#fbbf24', '#ffffff'], colors: ['#fbbf24', '#f59e0b', '#fde68a', '#ffd166', '#ffffff', '#fcd34d'] },
    report: { cls: 'chatting', icon: '.ficon', glyph: '\u2726', thanks: "We're on it", ring: '#60a5fa', sparks: ['#93c5fd', '#ffffff'], colors: ['#60a5fa', '#818cf8', '#a5b4fc', '#ffffff', '#38bdf8'] },
    follow: { cls: 'following', icon: '.ficon', glyph: '\u2665', thanks: 'See you there!', ring: '#e1306c', sparks: ['#fcaf45', '#ffffff'], colors: ['#f58529', '#feda77', '#dd2a7b', '#8134af', '#515bd4', '#ffffff'] },
    shield: { cls: 'guarding', icon: '.ficon', glyph: '\u2713', thanks: 'Stays with you', ring: '#34d399', sparks: ['#6ee7b7', '#ffffff'], colors: ['#10b981', '#34d399', '#6ee7b7', '#ffffff', '#a7f3d0'] },
  };
  const kindOf = (a) => (a.href.includes('instagram.com') ? CHEERS.follow : a.href.includes('buymeacoffee') ? CHEERS.love : a.href.endsWith('/reviews') ? CHEERS.star
    : a.href.endsWith('/support') ? CHEERS.report : CHEERS.shield);

  function run(btn, { layer = document.body, open }) {
    const cheer = kindOf(btn);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || btn.classList.contains(cheer.cls)) { open(); return; }
    btn.classList.add('cheer');
    // Wrap the label once so it can roll between e.g. "Chip in" and "Thank you!".
    let roll = btn.querySelector('.love-roll');
    const text = roll ? null : [...btn.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!roll && (text || !btn.classList.contains('icon-only'))) {
      roll = document.createElement('span');
      roll.className = 'love-roll';
      const a = document.createElement('span'), b = document.createElement('span');
      a.textContent = text ? text.textContent.trim() : 'Chip in';
      b.textContent = cheer.thanks || 'Thank you!';
      roll.append(a, b);
      text ? text.replaceWith(roll) : btn.append(roll);
    }
    const icon = btn.querySelector(cheer.icon), r = (icon || btn).getBoundingClientRect();
    const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    const fx = (cls, css) => { const el = document.createElement('span'); el.className = cls; el.style.cssText = `left:${x0}px;top:${y0}px;${css || ''}`; layer.append(el); return el; };
    btn.classList.remove(cheer.cls); void btn.offsetWidth; btn.classList.add(cheer.cls);
    // ring shockwave and sparks around the icon
    fx('love-ring', `border-color:${cheer.ring}`).animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1, borderWidth: '6px' }, { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0, borderWidth: '1px' }],
      { duration: 650, delay: 140, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).finished.then((a) => a.effect.target.remove());
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, d = 26 + (i % 2) * 10;
      fx('love-spark', `background:${cheer.sparks[i % 2]}`).animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(.3)`, opacity: 0 },
      ], { duration: 550, delay: 180, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' }).finished.then((x) => x.effect.target.remove());
    }
    // hearts / stars / sparkles burst outward, then float up
    for (let i = 0; i < 18; i++) {
      const h = fx('fly-heart', `color:${cheer.colors[i % cheer.colors.length]};font-size:${11 + Math.random() * 14}px`);
      h.textContent = cheer.glyph;
      const a = Math.random() * Math.PI * 2, burst = 30 + Math.random() * 50, up = 90 + Math.random() * 120, drift = (Math.random() - 0.5) * 80, spin = (Math.random() - 0.5) * 90;
      const bx = Math.cos(a) * burst, by = Math.sin(a) * burst * 0.6;
      h.animate([
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 },
        { transform: `translate(calc(-50% + ${bx}px), calc(-50% + ${by}px)) scale(1.2) rotate(${spin * 0.3}deg)`, opacity: 1, offset: 0.22 },
        { transform: `translate(calc(-50% + ${bx + drift}px), calc(-50% + ${by - up}px)) scale(.8) rotate(${spin}deg)`, opacity: 0 },
      ], { duration: 1300 + Math.random() * 700, delay: 200 + i * 28, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'both' }).finished.then(() => h.remove());
    }
    setTimeout(open, 1000);
    setTimeout(() => btn.classList.remove(cheer.cls), 2600);
  }

  // Styles for the effect and the icons (the app adds them to its page; the card to its shadow root).
  const CSS = `.ficon { flex: none; width: 17px; height: 17px; overflow: visible; filter: drop-shadow(0 1px 1.5px rgba(30, 20, 80, .3)); }
.ficon .hl { fill: #fff; opacity: .55; }
/* the "Chip in" heart: soft pink centre to deep red edge, a small gloss, and a light shadow */
.heart { display: inline-block; flex: none; width: 17px; height: 17px; margin: 0 1px 0 -3px; vertical-align: middle; overflow: visible;
  filter: drop-shadow(0 1px 1.5px rgba(150, 0, 40, .35)); margin-right: -1px; }
.heart .hl, .star .hl { fill: #fff; opacity: .6; }
.star { display: inline-block; flex: none; width: 17px; height: 17px; margin: 0 -1px 0 -3px; vertical-align: middle; overflow: visible;
  filter: drop-shadow(0 1px 1.5px rgba(160, 90, 0, .35)); }
.cheer.loving .heart path { fill: #fff; }
.cheer.loving .heart .hl { opacity: 0; }
/* clicked: squish, fill sweep, icon pop, label roll, shine; the ring, sparks and flying icons are spawned by run() */
.cheer { position: relative; overflow: hidden; isolation: isolate; }
.cheer > * { position: relative; z-index: 1; }
.cheer::before { content: ""; position: absolute; inset: 0; z-index: 0; border-radius: inherit;
  background: linear-gradient(90deg, #f43f5e, #ff6b8b 60%, #ff8fab); transform: scaleX(0); transform-origin: left; pointer-events: none; }
.cheer.starring::before { background: linear-gradient(90deg, #f59e0b, #fbbf24 55%, #fde68a); }
.cheer.chatting::before { background: linear-gradient(90deg, #4f46e5, #60a5fa 60%, #93c5fd); }
.cheer.guarding::before { background: linear-gradient(90deg, #047857, #10b981 55%, #34d399); }
.cheer.loving { color: #fff !important; animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both, love-glow 1.6s ease-out .2s both; }
.cheer.starring { color: #3d2500 !important; border-color: #f59e0b !important; animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both, star-glow 1.6s ease-out .2s both; }
.cheer.chatting, .cheer.guarding { color: #fff !important; border-color: transparent !important; animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both; }
.cheer.chatting { box-shadow: 0 0 0 0 rgba(96, 165, 250, .6); animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both, chat-glow 1.6s ease-out .2s both; }
.cheer.guarding { animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both, guard-glow 1.6s ease-out .2s both; }
.cheer.chatting::before, .cheer.guarding::before, .cheer.loving::before, .cheer.starring::before { animation: love-fill .38s cubic-bezier(.4, 0, .2, 1) .08s both, love-unfill .5s ease-in 2.05s forwards; }
.cheer.starring .star { animation: star-spin .7s cubic-bezier(.3, 1.5, .5, 1) .12s both, love-beat .9s ease-in-out .85s 1; transform-origin: center; }
.cheer.starring .star .hl { opacity: 0; }
.cheer.starring::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 45%; z-index: 2; transform: skewX(-20deg); pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .7), transparent); animation: love-shine .7s ease-in-out .55s both; }
.cheer.starring .love-roll > span:first-child, .cheer.chatting .love-roll > span:first-child, .cheer.guarding .love-roll > span:first-child { transform: translateY(-110%); opacity: 0; transition-delay: .25s; }
.cheer.starring .love-roll > span:last-child, .cheer.chatting .love-roll > span:last-child, .cheer.guarding .love-roll > span:last-child { transform: none; opacity: 1; transition-delay: .25s; }
.cheer.chatting::after, .cheer.guarding::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 45%; z-index: 2; transform: skewX(-20deg); pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .55), transparent); animation: love-shine .7s ease-in-out .55s both; }
.cheer.chatting .ficon { animation: chat-wiggle .8s ease-in-out .1s both; transform-origin: 30% 90%; }
.cheer.guarding .ficon { animation: love-pop .55s cubic-bezier(.3, 1.8, .5, 1) .12s both, guard-pulse 1.2s ease-out .6s 1; }
.cheer.chatting .ficon .hl, .cheer.guarding .ficon .hl { opacity: 0; }
@keyframes chat-wiggle { 0% { transform: scale(.4) rotate(0); } 25% { transform: scale(1.4) rotate(-14deg); } 45% { transform: scale(1.2) rotate(12deg); } 65% { transform: scale(1.15) rotate(-8deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes guard-pulse { 0% { filter: drop-shadow(0 0 0 rgba(52, 211, 153, .9)); } 100% { filter: drop-shadow(0 0 10px rgba(52, 211, 153, 0)); } }
@keyframes chat-glow { 0% { box-shadow: 0 0 0 0 rgba(96, 165, 250, .6); } 70%, 100% { box-shadow: 0 0 0 16px rgba(96, 165, 250, 0); } }
@keyframes guard-glow { 0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, .6); } 70%, 100% { box-shadow: 0 0 0 16px rgba(52, 211, 153, 0); } }
.fly-bubble { width: 1.15em; height: .82em; border-radius: .42em; }
.fly-bubble::after { content: ""; position: absolute; left: .2em; bottom: -.12em; width: .3em; height: .3em; background: inherit; transform: rotate(45deg); }
@keyframes star-spin { 0% { transform: scale(.2) rotate(-180deg); } 60% { transform: scale(1.6) rotate(20deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes star-glow { 0% { box-shadow: 0 0 0 0 rgba(251, 191, 36, .65); } 70%, 100% { box-shadow: 0 0 0 16px rgba(251, 191, 36, 0); } }
.cheer.loving .heart { animation: love-pop .55s cubic-bezier(.3, 1.8, .5, 1) .12s both, love-beat .9s ease-in-out .75s 1; transform-origin: center; }
.cheer.loving::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 45%; z-index: 2; transform: skewX(-20deg); pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .6), transparent); animation: love-shine .7s ease-in-out .55s both; }
.love-roll { display: inline-grid; height: 1.25em; overflow: hidden; line-height: 1.25; vertical-align: middle; }
.love-roll > span { grid-area: 1 / 1; transition: transform .45s cubic-bezier(.3, 1.4, .5, 1), opacity .3s ease; }
.love-roll > span:last-child { transform: translateY(110%); opacity: 0; }
.cheer.loving .love-roll > span:first-child { transform: translateY(-110%); opacity: 0; transition-delay: .25s; }
.cheer.loving .love-roll > span:last-child { transform: none; opacity: 1; transition-delay: .25s; }
@keyframes love-squish { 0% { transform: scale(1); } 25% { transform: scale(.88); } 60% { transform: scale(1.08); } 100% { transform: scale(1); } }
@keyframes love-glow { 0% { box-shadow: 0 0 0 0 rgba(255, 59, 92, .6); } 70%, 100% { box-shadow: 0 0 0 16px rgba(255, 59, 92, 0); } }
@keyframes love-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes love-unfill { from { transform: scaleX(1); opacity: 1; } to { transform: scaleX(1); opacity: 0; } }
@keyframes love-pop { 0% { transform: scale(.2); } 60% { transform: scale(1.6); } 100% { transform: scale(1); } }
@keyframes love-beat { 0%, 100% { transform: scale(1); } 20% { transform: scale(1.35); } 40% { transform: scale(1); } 60% { transform: scale(1.2); } }
@keyframes love-shine { from { left: -60%; } to { left: 130%; } }
.love-ring, .love-spark, .fly-heart { position: fixed; z-index: 1000; pointer-events: none; }
.love-ring { width: 26px; height: 26px; border-radius: 50%; border: 6px solid #ff6b8b; }
.love-spark { width: 5px; height: 5px; border-radius: 50%; }
.fly-heart { line-height: 1; will-change: transform, opacity; text-shadow: 0 2px 8px rgba(255, 59, 92, .4); }
/* "Follow us": the Instagram colours sweep across, the camera snaps, hearts float up */
.cheer.following::before { background: linear-gradient(90deg, #f58529, #dd2a7b 45%, #8134af 75%, #515bd4); animation: love-fill .38s cubic-bezier(.4, 0, .2, 1) .08s both, love-unfill .5s ease-in 2.05s forwards; }
.cheer.following { color: #fff !important; border-color: transparent !important; animation: love-squish .5s cubic-bezier(.3, 1.6, .5, 1) both, ig-glow 1.6s ease-out .2s both; }
.cheer.following .ficon { animation: ig-snap .6s cubic-bezier(.3, 1.6, .5, 1) .12s both, love-beat .9s ease-in-out .8s 1; transform-origin: center; }
.cheer.following::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 45%; z-index: 2; transform: skewX(-20deg); pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .6), transparent); animation: love-shine .7s ease-in-out .55s both; }
.cheer.following .love-roll > span:first-child { transform: translateY(-110%); opacity: 0; transition-delay: .25s; }
.cheer.following .love-roll > span:last-child { transform: none; opacity: 1; transition-delay: .25s; }
@keyframes ig-snap { 0% { transform: scale(.3) rotate(-25deg); } 55% { transform: scale(1.45) rotate(8deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ig-glow { 0% { box-shadow: 0 0 0 0 rgba(221, 42, 123, .6); } 70%, 100% { box-shadow: 0 0 0 16px rgba(221, 42, 123, 0); } }`;
  // The gradient icons, and the gradients they use (needed once per document or shadow root).
  const DEFS = `<svg class="svg-defs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs><radialGradient id="heartGrad" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffe3ea"/><stop offset=".42" stop-color="#ff5c7c"/><stop offset="1" stop-color="#d4103f"/></radialGradient>
    <radialGradient id="fbGrad" cx="38%" cy="28%" r="85%"><stop offset="0" stop-color="#e0f2ff"/><stop offset=".45" stop-color="#60a5fa"/><stop offset="1" stop-color="#4f46e5"/></radialGradient>
    <radialGradient id="pvGrad" cx="38%" cy="28%" r="85%"><stop offset="0" stop-color="#dcfce7"/><stop offset=".45" stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></radialGradient>
    <radialGradient id="igGrad" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285aeb"/></radialGradient>
    <radialGradient id="starGrad" cx="40%" cy="32%" r="80%"><stop offset="0" stop-color="#fff7d6"/><stop offset=".45" stop-color="#ffc83d"/><stop offset="1" stop-color="#f59e0b"/></radialGradient></defs></svg>`;
  const ICONS = {
    heart: `<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7l-1.2-1.1C5.4 14.7 2 11.6 2 7.9 2 4.9 4.4 2.5 7.4 2.5c1.7 0 3.4.8 4.6 2.1 1.2-1.3 2.9-2.1 4.6-2.1 3 0 5.4 2.4 5.4 5.4 0 3.7-3.4 6.8-8.8 11.7z" fill="url(#heartGrad)"/><ellipse class="hl" cx="7.6" cy="7" rx="2.3" ry="1.4" transform="rotate(-30 7.6 7)"/></svg>`,
    star: `<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z" fill="url(#starGrad)" stroke="#d97706" stroke-width=".8" stroke-linejoin="round"/><ellipse class="hl" cx="9.6" cy="8.6" rx="1.8" ry="1.1" transform="rotate(-30 9.6 8.6)"/></svg>`,
    bug: `<svg class="ficon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 12H4.2M7.2 16H4.6M16.8 12h3M16.8 16h2.6M8.6 9.4 6.6 7.6M15.4 9.4l2-1.8M10.3 5.4 9 3.4M13.7 5.4 15 3.4" fill="none" stroke="#4338ca" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="7.2" r="2.7" fill="#4338ca"/><rect x="7" y="8.6" width="10" height="12.4" rx="5" fill="url(#fbGrad)" stroke="#4338ca" stroke-width=".7"/><path d="M12 10.2v9.6" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/><ellipse class="hl" cx="9.6" cy="11.4" rx="1.2" ry="2" transform="rotate(20 9.6 11.4)"/></svg>`,
    shield: `<svg class="ficon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l8 3.1v5.8c0 5-3.4 9-8 10.4-4.6-1.4-8-5.4-8-10.4V5.5z" fill="url(#pvGrad)" stroke="#047857" stroke-width=".7" stroke-linejoin="round"/><path d="M8.4 12.2l2.5 2.5 4.8-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse class="hl" cx="9" cy="6.6" rx="2" ry=".9" transform="rotate(-18 9 6.6)"/></svg>`,
    instagram: `<svg class="ficon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.6" fill="url(#igGrad)"/><rect x="6.3" y="6.3" width="11.4" height="11.4" rx="3.5" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="2.75" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="15.7" cy="8.3" r="1" fill="#fff"/></svg>`,
  };
  window.criCheer = { run, CSS, DEFS, ICONS };
})();
