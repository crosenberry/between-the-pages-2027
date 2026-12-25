/* The Christmas gift entrance is a first-visit surprise, not a calendar gate. */
(() => {
  'use strict';
  const giftKey = 'btp-gift-opened-christmas-2026';
  const starts = new Date(2026, 11, 24, 0, 0, 0);
  const expires = new Date(2026, 11, 26, 0, 0, 0);
  const now = new Date();
  if (now < starts || now >= expires) return;
  try { if (localStorage.getItem(giftKey) === 'yes') return; } catch {}
  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'christmasGift';
  dialog.setAttribute('aria-labelledby', 'christmasGiftTitle');
  dialog.setAttribute('aria-describedby', 'christmasGiftMessage');
  dialog.innerHTML = `
    <div class="gift-scene">
      <div class="gift-stars" aria-hidden="true"></div>
      <p class="gift-eyebrow">Christmas 2026</p>
      <h2 id="christmasGiftTitle">Merry Christmas!</h2>
      <p class="gift-message" id="christmasGiftMessage">A little something for every day of the coming year, inspired by the stories you love.</p>
      <div class="gift-stage" aria-hidden="true">
        <div class="gift-book"><span class="gift-book-star">✦</span>Between<br>the Pages<small>2027</small></div>
        <div class="gift-paper left"></div><div class="gift-paper right"></div>
        <div class="gift-ribbon vertical"></div><div class="gift-ribbon horizontal"></div>
        <div class="gift-bow"><div class="gift-knot"></div></div>
        <div class="gift-sparkles">${Array.from({length:16}, (_,i)=>{const a=i*Math.PI/8;return `<span style="--dx:${Math.round(Math.cos(a)*(130+i%3*38))}px;--dy:${Math.round(Math.sin(a)*(130+i%3*38))}px;--spin:${i*23}deg">${i%2?'✧':'✦'}</span>`}).join('')}</div>
      </div>
      <button class="gift-open" type="button">Unwrap your gift</button>
      <p class="gift-hint">A year of stories awaits.</p>
    </div>`;
  document.body.append(dialog);
  const open = dialog.querySelector('.gift-open');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let opening = false;
  let expireTimer;
  const remember = () => { try { localStorage.setItem(giftKey, 'yes'); } catch {} };
  const close = () => {
    clearTimeout(expireTimer);
    if (dialog.open) dialog.close();
    dialog.remove();
    const heading = document.getElementById('main');
    if (heading) heading.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  };
  const unwrap = () => {
    if (opening) return;
    opening = true;
    remember();
    open.disabled = true;
    open.textContent = 'Enjoy your gift!';
    if (reduced) { close(); return; }
    dialog.classList.add('is-opening');
    setTimeout(() => { dialog.classList.add('is-leaving'); }, 1250);
    setTimeout(close, 1610);
  };
  open.addEventListener('click', unwrap);
  dialog.addEventListener('cancel', e => { e.preventDefault(); if (!opening) { remember(); close(); } });
  dialog.showModal();
  open.focus({preventScroll:true});
  expireTimer = setTimeout(close, Math.max(0, expires.getTime() - Date.now()));
})();
