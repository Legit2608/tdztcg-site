/* Product pages (p/, ko/, zh-hant/, zh-hans/) and the questions pages, which only use the header part. Stock status, notes and the cart are read live from
   stock.js, so changing a status there updates these pages too. */
{
const L = window.PAGE_LANG || 'en', I = window.I18N, S = window.SITE, p = window.STOCK[window.PRODUCT_ID], id = window.PRODUCT_ID;
const t = (k, v = {}) => { let s = I[L][k] ?? I.en[k] ?? k; for (const x in v) s = s.replaceAll(`{${x}}`, v[x]); return s; };
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $ = i => document.getElementById(i), KEY = 'tdz-cart-v2', MAX = 9999;
let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) {}
$('cartCount').textContent = Object.keys(cart).length;
if (p) {
const shelf = p.status === 'in' || p.status === 'low', can = shelf || p.status === 'order' || p.status === 'pre';
const home = L === 'en' ? '/' : `/${L.toLowerCase()}.html`;
const when = p.status === 'order' ? t('shipsOrder') : shelf ? t('ships') : '';
const cls = {in:'b-in', low:'b-low', order:'b-order', pre:'b-pre', soon:'b-soon', out:'b-out'}[p.status];
const wa = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(`Hi, I'd like a wholesale quote for: ${p.name}`)}`;
const draw = () => {
  const n = cart[id] || 0;
  $('cartCount').textContent = Object.keys(cart).length;
  $('when').innerHTML = `<span class="badge ${cls}">${esc(t('st.' + p.status))}</span>${esc(when)}`;
  $('buy').innerHTML = (!can ? '' : n
    ? `<div class="qty"><button type="button" data-d="-1" aria-label="−">−</button><span class="qmid"><input class="qty-in" type="number" inputmode="numeric" min="0" max="${MAX}" value="${n}" aria-label="${esc(t('qtyLabel'))}"><small>${esc(t('inCartShort'))}</small></span><button type="button" data-d="1" aria-label="+">+</button></div><a class="btn btn-brand" href="${home}#cart">${esc(t('cart.quote'))}</a>`
    : `<button class="btn btn-brand" type="button" data-add="1">${esc(t(p.status === 'pre' ? 'preorder' : 'add'))}</button>`)
    + `<a class="btn btn-line" href="${esc(wa)}" target="_blank" rel="noopener">${document.querySelector('.m-wa svg').outerHTML}${esc(can ? 'WhatsApp' : t('ask'))}</a>`;
};
const set = n => {
  if (n > 0) cart[id] = Math.min(n, MAX); else delete cart[id];
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (_) {}
  draw();
};
/* the first tap adds the suggested quantity */
$('buy').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.add ? p.moq || 1 : (cart[id] || 0) + +b.dataset.d); });
$('buy').addEventListener('change', e => { if (e.target.matches('.qty-in')) set(Math.max(0, parseInt(e.target.value, 10) || 0)); });
draw();
}
/* header: language list goes to this product in that language, or to that language's home page */
const show = (b, m, v) => { $(m).hidden = !v; $(b).setAttribute('aria-expanded', v); };
$('langCode').textContent = L.startsWith('zh') ? (L === 'zh-Hans' ? '简' : '繁') : L.toUpperCase();
$('langMenu').innerHTML = window.LANGS.map(([c, n]) => `<li role="option" aria-selected="${c === L}" data-lang="${c}" tabindex="-1">${esc(n)}</li>`).join('');
const go = c => { try { localStorage.setItem('tdz-lang', c); } catch (_) {} location.href = document.querySelector(`.langs [hreflang="${c}"]`)?.getAttribute('href') || `/${c.toLowerCase()}.html`; };
document.addEventListener('click', e => {
  const li = e.target.closest('[data-lang]'); if (li) return go(li.dataset.lang);
  show('langBtn', 'langMenu', !!e.target.closest('#langBtn') && $('langMenu').hidden);
  show('menuBtn', 'mobileNav', !!e.target.closest('#menuBtn') && $('mobileNav').hidden);
  if (!$('langMenu').hidden) $('langMenu').querySelector('[aria-selected=true]')?.focus();
});
$('langMenu').addEventListener('keydown', e => {
  const a = [...$('langMenu').children], i = a.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[(i + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); }
  if (e.key === 'Enter' && i >= 0) go(a[i].dataset.lang);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('langMenu').hidden) $('langBtn').focus(); show('langBtn', 'langMenu', false); show('menuBtn', 'mobileNav', false); } });
}
