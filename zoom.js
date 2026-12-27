/* Tap a photo to see it full screen. Works on the home page and the product pages. */
{
const L = document.documentElement.lang, t = k => (window.I18N[L] || window.I18N.en)[k] || window.I18N.en[k];
const btns = [...document.querySelectorAll('.zoom')];
if (btns.length && window.HTMLDialogElement) {
  const box = document.createElement('dialog'); box.className = 'lightbox';
  box.innerHTML = `<button class="lb-x" type="button" aria-label="${t('ph.close')}">×</button><img alt=""><p></p>` + (btns.length > 1
    ? `<button class="lb-prev" type="button" aria-label="${t('ph.prev')}">‹</button><button class="lb-next" type="button" aria-label="${t('ph.next')}">›</button>` : '');
  document.body.append(box);
  let i = 0;
  const show = n => {
    i = (n + btns.length) % btns.length;
    const im = btns[i].querySelector('img'), cap = btns[i].parentNode.querySelector('figcaption').textContent;
    box.querySelector('img').src = im.currentSrc || im.src; box.querySelector('img').alt = cap; box.querySelector('p').textContent = cap;
  };
  btns.forEach((b, n) => {
    b.querySelector('img').alt = b.parentNode.querySelector('figcaption').textContent;
    b.addEventListener('click', () => { show(n); box.showModal(); document.documentElement.style.overflow = 'hidden'; });
  });
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  box.addEventListener('click', e => { if (e.target.closest('.lb-prev')) show(i - 1); else if (e.target.closest('.lb-next')) show(i + 1); else if (!e.target.closest('img,p')) box.close(); });
  box.addEventListener('keydown', e => { if (btns.length < 2) return; if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
}
}
