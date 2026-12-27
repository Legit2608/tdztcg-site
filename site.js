{
const S = window.SITE || {}, SETS = window.SETS || [], SHIP = window.SHIPPING || [];
const LANGS = window.LANGS || [['en', 'English']], I18N = window.I18N || {en: {}};
const nCountries = SHIP.reduce((a, r) => a + r.countries.length, 0);
const STOCK = (window.STOCK || []).map((p, i) => ({...p, id: i}));
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- language: saved choice, else the visitor's browser/device language, else English ---------- */
const pickLang = () => {
  if (window.PAGE_LANG) return window.PAGE_LANG;   // set on ko.html, zh-hant.html and the other language pages
  try { const saved = localStorage.getItem('tdz-lang'); if (saved && I18N[saved]) return saved; } catch (_) {}
  for (const raw of navigator.languages || [navigator.language || 'en']) {
    const l = raw.toLowerCase();
    if (l.startsWith('zh')) return /tw|hk|mo|hant/.test(l) ? 'zh-Hant' : 'zh-Hans';
    const base = l.split('-')[0];
    if (I18N[base]) return base;
  }
  return 'en';
};
let lang = pickLang();
/* while the cart or quote window is open the page behind it can't scroll or take focus */
const lock = v => {
  const bar = innerWidth - document.documentElement.clientWidth;
  document.querySelectorAll('.skip,header,main,footer,.wa-fab').forEach(e => { e.inert = v; });
  document.body.style.overflow = v ? 'hidden' : '';
  document.body.style.paddingRight = v && bar > 0 ? bar + 'px' : '';
};
const homeUrl = l => l === 'en' ? '/' : `/${l.toLowerCase()}`;
/* every product has its own page, made by tdz-tcg-build/build.js; the address comes from the product name */
const slug = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pageUrl = p => `/${{ko: 'ko', 'zh-Hant': 'zh-hant', 'zh-Hans': 'zh-hans'}[lang] || 'p'}/${slug(p.name)}`;
const t = (key, vars = {}) => {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
};
const locale = () => ({'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-HK'}[lang] || (lang === 'en' ? 'en-CA' : lang));
const fmtDate = d => d ? new Date(d + 'T12:00').toLocaleDateString(locale(), {month: 'short', day: 'numeric', year: 'numeric'}) : '';

const ST = {
  in:   {key:'st.in',   cls:'b-in',   rank:0},
  low:  {key:'st.low',  cls:'b-low',  rank:1},
  order:{key:'st.order',cls:'b-order',rank:1},
  pre:  {key:'st.pre',  cls:'b-pre',  rank:2},
  soon: {key:'st.soon', cls:'b-soon', rank:3},
  out:  {key:'st.out',  cls:'b-out',  rank:4}
};
const setRank = p => { const i = SETS.findIndex(s => s.set === p.set); return i < 0 ? 99 : i; };
const onShelf = p => p.status === 'in' || p.status === 'low';
const canBuy = p => onShelf(p) || p.status === 'pre' || p.status === 'order';
const timing = p => p.status === 'pre' ? t('afterRelease', {d: fmtDate(p.release)}) : p.status === 'order' ? t('shipsOrder') : onShelf(p) ? t('ships') : '';
const noteFor = p => p.noteKey ? t(p.noteKey) : lang === 'en' ? p.note || '' : '';
const MAX = 9999;
/* product shots that aren't wide banners (Delta Reign, One Piece) are shown whole instead of cropped */
const fit = src => /\/(dr-|dri-|op-|30th-mew)/.test(src) ? ' contain' : '';

/* ---------- cart state (saved in this browser) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('tdz-cart-v2') || '{}'); } catch (_) {}
for (const id in cart) if (!STOCK[id] || !(cart[id] > 0)) delete cart[id];
const save = () => { try { localStorage.setItem('tdz-cart-v2', JSON.stringify(cart)); } catch (_) {} };
const totalQty = () => Object.values(cart).reduce((a, n) => a + n, 0);
const qtyCtl = (id, n, label = true) => `<div class="qty"><button type="button" data-dec="${id}" aria-label="−">−</button><span class="qmid"><input class="qty-in" type="number" inputmode="numeric" min="0" max="${MAX}" value="${n}" data-qty="${id}" aria-label="${esc(t('qtyLabel'))}">${label ? `<small>${esc(t('inCartShort'))}</small>` : ''}</span><button type="button" data-inc="${id}" aria-label="+">+</button></div>`;
/* suggested order quantity = the moq number in stock.js */
const suggest = id => { const p = STOCK[id], n = cart[id] || 0; if (!p.moq) return ''; return `<p class="sugg">${esc(t('sugg', {n: p.moq}))}${n === p.moq ? ' ✓' : ` <button type="button" class="use" data-use="${id}">${esc(t('useSugg'))}</button>`}</p>`; };
const footFor = p => canBuy(p)
  ? (cart[p.id] ? qtyCtl(p.id, cart[p.id]) : `<button class="btn btn-brand add" type="button" data-inc="${p.id}">${esc(t(p.status === 'pre' ? 'preorder' : 'add'))}</button>`)
  : `<button class="btn btn-line add" type="button" data-ask="${p.id}">${esc(t('ask'))}</button>`;

/* ---------- static text ---------- */
const applyStatic = () => {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('shipLead').innerHTML = t('ship.p1', {n: nCountries});
  $('qmSubmit').textContent = t(S.formspree ? 'qm.send' : 'qm.mail');
  $('langCode').textContent = lang.startsWith('zh') ? (lang === 'zh-Hans' ? '简' : '繁') : lang.toUpperCase();
  $('langMenu').innerHTML = LANGS.map(([code, name]) => `<li role="option" aria-selected="${code === lang}" data-lang="${code}" tabindex="-1">${esc(name)}</li>`).join('');
  $('updated').textContent = t('stock.updated', {d: fmtDate(S.updated)});
  $('copy').textContent = `© ${new Date().getFullYear()} ${S.name || 'TDZ Collectibles'}.`;
  const ids = [S.legalName && `${S.legalName}, registered in Ontario`, S.bn && `Business Number ${S.bn}`, S.bin && `Ontario BIN ${S.bin}`, S.gst && `GST/HST ${S.gst}`];
  $('idList').innerHTML = [...ids, t('wholesaleOnly')].filter(Boolean).map(b => `<li>${esc(b)}</li>`).join('');
  $('footId').innerHTML = [S.city, S.email, S.phone, S.bn && `BN ${S.bn}`, S.bin && `Ontario BIN ${S.bin}`, S.gst && `GST/HST ${S.gst}`].filter(Boolean).map(esc).join('<br>');
};

/* ---------- contact cards ---------- */
const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2z" fill="#fff"/><path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.4 0 .5.7 1.2 1.7 2.1 2.9 2.8.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.6.5-1.4.7-2.2.5-2.8-.8-5-3-5.9-5.7-.3-.9-.1-1.8.4-2.4z" fill="#25d366"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="#fff"/></svg>',
  kk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4C6.8 4 2.6 7.3 2.6 11.4c0 2.7 1.8 5 4.5 6.3l-.9 3.3c-.1.3.2.5.5.3l3.9-2.6c.5.1.9.1 1.4.1 5.2 0 9.4-3.3 9.4-7.4S17.2 4 12 4z" fill="#191919"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.8 7l8.2 6 8.2-6" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'
};
const card = (cls, href, icon, title, detail, action) => `<a class="cc ${cls}" href="${href}" target="_blank" rel="noopener"><span class="ic">${icon}</span><span class="cc-txt"><b>${esc(title)}</b><small>${detail}</small></span><span class="go">${esc(action)}</span></a>`;
const renderContact = () => {
  const ch = [];
  if (S.whatsapp) ch.push(card('cc-wa', `https://wa.me/${esc(S.whatsapp)}`, ICON.wa, 'WhatsApp', esc(S.phone || '+' + S.whatsapp), t('ct.wa')));
  if (S.instagram) ch.push(card('cc-ig', `https://ig.me/m/${esc(S.instagram)}`, ICON.ig, t('ct.igT'), '@' + esc(S.instagram), t('ct.ig')));
  /* first for Korean visitors, after Instagram for everyone else */
  if (S.kakao) ch.splice(lang === 'ko' ? 0 : ch.length, 0, `<button class="cc cc-kk" type="button" id="kakao"><span class="ic">${ICON.kk}</span><span class="cc-txt"><b>${esc(t('ct.kkT'))}</b><small role="status">ID: ${esc(S.kakao)}</small></span><span class="go">${esc(t('ct.kk'))}</span></button>`);
  if (S.email) ch.push(card('cc-mail', `mailto:${esc(S.email)}`, ICON.mail, t('ct.mailT'), esc(S.email), t('ct.mail')));
  $('channels').innerHTML = ch.join('');
  if (S.kakao) $('kakao').onclick = async e => {
    const small = e.currentTarget.querySelector('small');
    try { await navigator.clipboard.writeText(S.kakao); } catch { getSelection().selectAllChildren(small); return; }
    small.textContent = t('ct.kkOk', {id: S.kakao});
    clearTimeout(small.timer); small.timer = setTimeout(() => { small.textContent = `ID: ${S.kakao}`; }, 5000);
  };
  $('channelsMore').innerHTML = [S.phone && `${esc(t('ct.call'))} <a href="tel:+1${esc(S.phone.replace(/\D/g, ''))}">${esc(S.phone)}</a>`, S.city && esc(t('ct.based', {c: S.city}))].filter(Boolean).join('<br>');
};

/* ---------- facts, product lines, featured product, shipping table ---------- */
const renderTop = () => {
  $('facts').innerHTML = [
    [STOCK.filter(onShelf).length, t('facts.ready')],
    [SETS.length, t('facts.lines')],
    [t('facts.packN'), t('facts.pack')],
    [nCountries, t('facts.countries')]
  ].map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');

  $('sets').innerHTML = SETS.map(s => {
    const ready = STOCK.filter(p => p.set === s.set && onShelf(p)).length;
    return `<button class="set" type="button" data-set="${esc(s.set)}">
      <span class="set-img${fit(s.img)}"><img src="${esc(s.img)}" alt="" width="578" height="325" decoding="async"></span>
      <span class="set-txt"><b>${esc(s.set)}</b><small>${esc(ready ? t(ready === 1 ? 'sets.one' : 'sets.many', {n: ready}) : t(STOCK.some(p => p.set === s.set && canBuy(p)) ? 'st.order' : 'st.out'))}</small><span class="shop">${esc(t('shopNow'))}</span></span></button>`;
  }).join('');

  /* the two products marked "feature" in stock.js; the page can be opened straight at them, e.g. #upc */
  $('feature').innerHTML = STOCK.filter(p => p.feature && canBuy(p)).slice(0, 2).map(p => `<article class="card feat" id="${esc(p.feature)}">
      <div class="art${fit(p.img)}"><img src="${esc(p.img)}" alt="${esc(p.name)}" width="578" height="325" decoding="async"><span class="badge ${ST[p.status].cls}">${esc(t(ST[p.status].key))}</span></div>
      <div class="card-body">
        <h2><a href="${pageUrl(p)}">${esc(p.title || p.name)}</a></h2>
        ${noteFor(p) ? `<p class="card-note">${esc(noteFor(p))}</p>` : ''}
        <p class="card-note">${esc(timing(p))}</p>
        <div class="card-foot" data-foot="${p.id}">${footFor(p)}</div>
      </div></article>`).join('');

  const codes = {Canada:'CA','United States':'US','Puerto Rico':'PR',Mexico:'MX','United Kingdom':'GB',Austria:'AT',Belgium:'BE',Bulgaria:'BG',Croatia:'HR',Cyprus:'CY',Czechia:'CZ',Denmark:'DK',Estonia:'EE',Finland:'FI',France:'FR',Germany:'DE',Greece:'GR',Hungary:'HU',Ireland:'IE',Italy:'IT',Latvia:'LV',Lithuania:'LT',Luxembourg:'LU',Malta:'MT',Netherlands:'NL',Poland:'PL',Portugal:'PT',Romania:'RO',Slovakia:'SK',Slovenia:'SI',Spain:'ES',Sweden:'SE',Norway:'NO',Switzerland:'CH',Iceland:'IS',Japan:'JP','South Korea':'KR','Hong Kong':'HK',Macau:'MO',Taiwan:'TW',Singapore:'SG',Malaysia:'MY',Thailand:'TH',Australia:'AU','New Zealand':'NZ','United Arab Emirates':'AE','Saudi Arabia':'SA',Qatar:'QA',Kuwait:'KW',Bahrain:'BH',Israel:'IL'};
  let names; try { names = lang !== 'en' && new Intl.DisplayNames([locale()], {type: 'region', style: 'short'}); } catch (_) {}
  const cn = c => names && codes[c] ? names.of(codes[c]) : c;
  $('shipFact').textContent = t('ship.fact', {d: SHIP[0].days});
  $('shipRows').innerHTML = SHIP.map(r => `<tr><td>${esc(r.key ? t(r.key) : cn(r.region))}${r.countries.length > 1 ? `<small class="countries">${r.countries.map(c => esc(cn(c))).join(lang.startsWith('zh') || lang === 'ja' ? '、' : ', ')}</small>` : ''}</td><td>${esc(t(r.duty))}</td></tr>`).join('');
};

/* ---------- cart drawer ---------- */
const renderCart = () => {
  const ids = Object.keys(cart);
  $('cartCount').textContent = ids.length;   // number of products; the unit total is in the cart
  $('cartItems').innerHTML = ids.length
    ? ids.map(id => `<div class="ci"><img src="${esc(STOCK[id].img)}" alt=""><p>${esc(STOCK[id].name)}</p>${qtyCtl(id, cart[id], false)}<div class="ci-row">${suggest(id)}<button class="use rm" type="button" data-rm="${id}">${esc(t('remove'))}</button></div></div>`).join('')
    : `<div class="cart-empty"><p class="muted">${esc(t('cart.empty'))}</p><button class="btn btn-line" type="button" id="toStock">${esc(t('hero.shop'))}</button></div>`;
  $('cartSummary').textContent = ids.length ? t(ids.length === 1 ? 'cart.sum1' : 'cart.sum', {p: ids.length, n: totalQty()}) : '';
  $('toQuote').hidden = !ids.length; document.querySelector('.moq-note').hidden = !ids.length;
  $('formCart').hidden = !ids.length;
  $('formCart').innerHTML = ids.length ? `<b>${esc(t('f.cartInc'))}</b><ul>${ids.map(id => `<li>${cart[id]} × ${esc(STOCK[id].name)}</li>`).join('')}</ul>` : '';
};
const setQty = (id, n) => {
  if (n > 0) cart[id] = Math.min(n, MAX); else delete cart[id];
  save();
  document.querySelectorAll(`[data-foot="${id}"]`).forEach(el => el.innerHTML = footFor(STOCK[id]));
  renderCart();
  const c = $('cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
};

/* product photo flies from its card into the cart button */
const flyToCart = btn => {
  const img = btn.closest('.card')?.querySelector('img'), target = $('openCart');
  if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
  const ghost = img.cloneNode();
  ghost.className = 'fly';
  Object.assign(ghost.style, {left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px'});
  document.body.appendChild(ghost);
  setTimeout(() => ghost.remove(), 1000);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  ghost.animate([
    {transform: 'translate(0,0) scale(1)', opacity: 1},
    {transform: `translate(${dx * .6}px,${dy * .6 - 60}px) scale(.45)`, opacity: .95, offset: .6},
    {transform: `translate(${dx}px,${dy}px) scale(.08)`, opacity: .3}
  ], {duration: 650, easing: 'cubic-bezier(.5,0,.3,1)'}).onfinish = () => {
    ghost.remove();
    target.animate([{transform: 'scale(1)'}, {transform: 'scale(1.12)'}, {transform: 'scale(1)'}], {duration: 260});
  };
};

/* ---------- filters and grid ---------- */
const state = {set: 'All', status: 'all', fmt: '', q: ''};
const statusOpts = [['all', 'st.all'], ['shelf', 'st.shelf'], ['order', 'st.order'], ['pre', 'st.pre'], ['soon', 'st.soon'], ['out', 'st.out']];
const matchStatus = (p, s) => s === 'all' || (s === 'shelf' ? onShelf(p) : p.status === s);
const renderChips = () => {
  $('setChips').innerHTML = ['All', ...SETS.map(s => s.set)].map(g => `<button class="chip" type="button" data-chipset="${esc(g)}" aria-pressed="${state.set === g}">${esc(g === 'All' ? t('allSets') : g)}</button>`).join('');
  $('statusChips').innerHTML = statusOpts.filter(([k]) => k === 'all' || STOCK.some(p => matchStatus(p, k))).map(([k, l]) => `<button class="chip" type="button" data-status="${k}" aria-pressed="${state.status === k}">${esc(t(l))}</button>`).join('');
  $('fmt').innerHTML = `<option value="">${esc(t('allFormats'))}</option>` + [...new Set(STOCK.map(p => p.format))].sort().map(f => `<option${f === state.fmt ? ' selected' : ''}>${esc(f)}</option>`).join('');
};
const renderGrid = () => {
  const q = state.q.trim().toLowerCase();
  const list = STOCK.filter(p => (state.set === 'All' || p.set === state.set) && matchStatus(p, state.status) && (!state.fmt || p.format === state.fmt) && (!q || (p.name + ' ' + p.set + ' ' + p.format).toLowerCase().includes(q)))
    .sort((a, b) => !!(b.feature && canBuy(b)) - !!(a.feature && canBuy(a)) || (ST[a.status].rank > 2) - (ST[b.status].rank > 2) || setRank(a) - setRank(b) || a.id - b.id);
  $('grid').innerHTML = list.length ? list.map(p => {
    const st = ST[p.status], deal = p.deal && onShelf(p);
    const sub = timing(p), note = noteFor(p);
    return `<article class="card${p.status === 'out' ? ' is-out' : ''}${deal ? ' is-deal' : ''}">
      <div class="art${fit(p.img)}"><img src="${esc(p.img)}" alt="${esc(p.name)}" width="578" height="325" loading="lazy" decoding="async"><span class="badge ${st.cls}">${esc(t(st.key))}</span>${deal ? `<span class="badge b-deal">${esc(t('deal'))}</span>` : ''}</div>
      <div class="card-body">
        <span class="card-set">${esc(p.set)}</span>
        <h3><a href="${pageUrl(p)}">${esc(p.name)}</a></h3>
        ${p.price ? `<p class="price">CA$${Number(p.price).toFixed(2)}</p>` : ''}
        ${note ? `<p class="card-note">${esc(note)}</p>` : ''}
        ${sub ? `<p class="card-note">${esc(sub)}</p>` : ''}
        <div class="card-foot" data-foot="${p.id}">${footFor(p)}</div>
      </div></article>`;
  }).join('') : `<div class="empty"><p>${esc(t('empty'))}</p><button class="btn btn-line" type="button" id="resetF">${esc(t('showAll'))}</button></div>`;
};
const render = () => { renderChips(); renderGrid(); };
const resetFilters = () => { Object.assign(state, {set: 'All', status: 'all', fmt: '', q: ''}); $('q').value = ''; };

const renderAll = () => { applyStatic(); renderContact(); renderTop(); render(); renderCart(); };
renderAll();
/* featured products are drawn after the page loads, so go to their link now */
if (/^#[\w-]+$/.test(location.hash)) document.querySelector(`#feature ${location.hash}`)?.scrollIntoView();

/* ---------- language menu ---------- */
const openLang = v => { $('langMenu').hidden = !v; $('langBtn').setAttribute('aria-expanded', v); if (v) $('langMenu').querySelector('[aria-selected=true]')?.focus(); };
const setLang = code => {
  if (!I18N[code]) return;
  try { localStorage.setItem('tdz-lang', code); } catch (_) {}
  if (code === lang) { openLang(false); return; }
  location.href = homeUrl(code) + section;
};
$('langMenu').addEventListener('keydown', e => {
  const items = [...$('langMenu').children], i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  if (e.key === 'Enter' && i >= 0) setLang(items[i].dataset.lang);
});

/* ---------- one click handler for the whole page ---------- */
const openMenu = v => { $('mobileNav').hidden = !v; $('menuBtn').setAttribute('aria-expanded', v); };
const openDrawer = v => {
  const was = !$('drawer').hidden;
  $('drawer').hidden = !v; $('scrim').hidden = !v;
  if (v) { lock(true); $('closeCart').focus(); } else if (was) { lock(false); $('openCart').focus({preventScroll: true}); }
};
/* the legal details are folded; links to them unfold them */
const unfold = h => { if (h === '#terms' || h === '#privacy') document.querySelector(h + ' details').open = true; };
unfold(location.hash);
/* once the page has jumped to a section, take the #name out of the address; the section is kept for the language menu */
let section = '';
const tidy = () => {
  if (!location.href.includes('#')) return;
  section = location.hash === '#cart' ? '' : location.hash;
  history.replaceState(history.state, '', location.pathname + location.search);
};
addEventListener('hashchange', () => { unfold(location.hash); tidy(); });
addEventListener('load', () => setTimeout(tidy, 400));
document.addEventListener('click', e => {
  if (!e.target.closest('.lang')) openLang(false);
  if (!e.target.closest('.top')) openMenu(false);
  const li = e.target.closest('[data-lang]');
  if (li) { setLang(li.dataset.lang); return; }
  const t_ = e.target.closest('button,a');
  if (!t_) return;
  const d = t_.dataset;
  if (t_.closest('#mobileNav')) openMenu(false);
  if (t_.hash) unfold(t_.hash);
  if (t_.getAttribute('href')?.startsWith('#')) setTimeout(tidy);
  /* buttons are redrawn after a change, so put the focus back where it was */
  const box = t_.closest('[data-foot]') ? `[data-foot="${t_.closest('[data-foot]').dataset.foot}"]` : t_.closest('#cartItems') ? '#cartItems' : '';
  if (t_.id === 'langBtn') openLang($('langMenu').hidden);
  else if (t_.id === 'menuBtn') openMenu($('mobileNav').hidden);
  else if (d.inc) { if (!t_.closest('.drawer')) flyToCart(t_); setQty(+d.inc, cart[d.inc] ? cart[d.inc] + 1 : STOCK[+d.inc].moq || 1); }   // the first tap adds the suggested quantity
  else if (d.dec) setQty(+d.dec, (cart[d.dec] || 0) - 1);
  else if (d.use) setQty(+d.use, STOCK[+d.use].moq);
  else if (d.rm) setQty(+d.rm, 0);
  else if (t_.id === 'toStock') { openDrawer(false); $('stock').scrollIntoView(); }
  else if (d.chipset) { state.set = d.chipset; render(); }
  else if (d.set) { resetFilters(); state.set = d.set; render(); $('stock').scrollIntoView(); }
  else if (d.status) { state.status = d.status; render(); }
  else if (t_.id === 'resetF') { resetFilters(); render(); }
  else if (t_.id === 'openCart') openDrawer(true);
  else if (t_.id === 'closeCart') openDrawer(false);
  else if (t_.id === 'toQuote') openQuote(true);
  else if (t_.id === 'closeQm' || t_.id === 'closeQm2') openQuote(false);
  else if (t_.id === 'backToCart') { openQuote(false); openDrawer(true); }
  else if (t_.id === 'qmWa') sendQuote('wa');
  else if (d.ask) { $('fMsg').value = t('askMsg', {n: STOCK[+d.ask].name}); $('contactForm').scrollIntoView({block: 'center'}); $('fStore').focus({preventScroll: true}); }
  if (!t_.isConnected && box) {
    const id = d.inc || d.dec || d.use, root = [...document.querySelectorAll(box)].find(el => el.offsetParent) || document;
    (root.querySelector(id && `[data-${d.dec ? 'dec' : 'inc'}="${id}"]`) || $('closeCart')).focus({preventScroll: true});
  } else if (!t_.isConnected && (d.chipset || d.status)) document.querySelector(d.chipset ? '#setChips [aria-pressed=true]' : '#statusChips [aria-pressed=true]')?.focus({preventScroll: true});
});
$('scrim').addEventListener('click', () => openDrawer(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const inLang = !$('langMenu').hidden; openDrawer(false); openQuote(false); openLang(false); openMenu(false); if (inLang) $('langBtn').focus(); } });
$('fmt').addEventListener('change', e => { state.fmt = e.target.value; renderGrid(); });
/* typing a quantity: applied when the field loses focus or Enter is pressed; 0 removes the item */
document.addEventListener('change', e => {
  const el = e.target.closest('[data-qty]'); if (!el) return;
  const n = Math.max(0, Math.min(MAX, parseInt(el.value, 10) || 0));
  setQty(+el.dataset.qty, n);
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-qty]')) e.target.blur(); });
document.addEventListener('focusin', e => { if (e.target.matches('[data-qty]')) e.target.select(); });
let qT; $('q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { state.q = e.target.value; renderGrid(); }, 150); });

/* ---------- quote request window (opened from the cart) ---------- */
const openQuote = v => {
  if (v) {
    openDrawer(false);
    const ids = Object.keys(cart);
    $('qmItems').innerHTML = `<b>${esc(t(ids.length === 1 ? 'qm.items1' : 'qm.items', {p: ids.length, n: totalQty()}))}</b><ul>${ids.map(id => `<li><span>${esc(STOCK[id].name)}</span><span>× ${cart[id]}</span></li>`).join('')}</ul>`;
    $('quoteForm').hidden = false; $('qmDone').hidden = true; $('qmStatus').textContent = '';
    $('qmWa').hidden = !S.whatsapp;
  }
  const was = !$('quoteModal').hidden;
  $('quoteModal').hidden = !v;
  if (v) { lock(true); $('qStore').focus(); } else if (was) { lock(false); $('openCart').focus({preventScroll: true}); }
};
document.addEventListener('input', e => { if (e.target.value && e.target.getAttribute('aria-invalid') === 'true') e.target.removeAttribute('aria-invalid'); });
const checkFields = ids => {
  let bad = null;
  ids.forEach(id => { const el = $(id), ok = el.value.trim() && (el.type !== 'email' || /.+@.+\..+/.test(el.value)); el.setAttribute('aria-invalid', !ok); if (!ok && !bad) bad = el; });
  return bad;
};
/* sends a form to Formspree (if set up in stock.js); resolves true when it was delivered */
const postForm = async data => {
  const r = await fetch(`https://formspree.io/f/${encodeURIComponent(S.formspree)}`, {
    method: 'POST', headers: {'Accept': 'application/json', 'Content-Type': 'application/json'}, body: JSON.stringify(data)
  });
  return r.ok;
};
const busy = (btn, on) => { if (on) { btn.dataset.label = btn.textContent; btn.textContent = t('sending'); } else if (btn.dataset.label) btn.textContent = btn.dataset.label; btn.disabled = on; };
const orderLines = () => Object.keys(cart).map(id => `${cart[id]} x ${STOCK[id].name}`).join('\n');

const sendQuote = async how => {
  const bad = checkFields(['qStore', 'qName', 'qEmail', 'qShip']);
  if (bad) { $('qmStatus').textContent = t('f.err'); bad.focus(); return; }
  $('qmStatus').textContent = '';
  const order = orderLines();
  const text = `Quote request\nShop: ${$('qStore').value}\nName: ${$('qName').value}\nEmail: ${$('qEmail').value}\nShip to: ${$('qShip').value}\nLanguage: ${lang}\n\nItems:\n${order}${$('qMsg').value.trim() ? '\n\nMessage: ' + $('qMsg').value.trim() : ''}`;
  let done;
  if (how === 'wa') {
    window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    done = t('qm.doneWa');
  } else if (S.formspree) {
    const btn = $('qmSubmit'); busy(btn, true);
    let ok = false;
    try { ok = await postForm({_subject: `Quote request: ${$('qStore').value}`, email: $('qEmail').value, store: $('qStore').value, name: $('qName').value, ship_to: $('qShip').value, language: lang, items: order, message: $('qMsg').value}); } catch (_) {}
    busy(btn, false);
    if (!ok) { $('qmStatus').textContent = t('f.fail', {e: S.email}); return; }
    done = t('qm.sent', {e: $('qEmail').value});
  } else {
    location.href = `mailto:${S.email}?subject=${encodeURIComponent('Quote request: ' + $('qStore').value)}&body=${encodeURIComponent(text)}`;
    done = t('qm.doneMail', {e: S.email});
  }
  $('quoteForm').hidden = true; $('qmDone').hidden = false;
  $('qmDoneTitle').textContent = how !== 'wa' && S.formspree ? t('qm.sentTitle') : t('qm.done');
  $('qmDoneTxt').textContent = done;
};
$('quoteForm').addEventListener('submit', e => { e.preventDefault(); sendQuote('mail'); });
$('quoteModal').addEventListener('click', e => { if (e.target === $('quoteModal')) openQuote(false); });

/* ---------- contact form: opens the buyer's email app with everything filled in ---------- */
$('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const bad = checkFields(['fStore', 'fName', 'fEmail', 'fShip']);
  const st = $('formStatus');
  if (bad) { st.className = 'form-status err'; st.textContent = t('f.err'); bad.focus(); return; }
  const order = orderLines();
  if (S.formspree) {
    const btn = e.target.querySelector('[type=submit]'); busy(btn, true);
    let ok = false;
    try { ok = await postForm({_subject: `Website enquiry: ${$('fStore').value}`, email: $('fEmail').value, store: $('fStore').value, name: $('fName').value, ship_to: $('fShip').value, language: lang, message: $('fMsg').value, cart: order}); } catch (_) {}
    busy(btn, false);
    st.className = ok ? 'form-status ok' : 'form-status err';
    st.textContent = ok ? t('f.sent') : t('f.fail', {e: S.email});
    if (ok) e.target.querySelectorAll('input,textarea').forEach(el => el.value = '');
    return;
  }
  const body = `Store: ${$('fStore').value}\nName: ${$('fName').value}\nEmail: ${$('fEmail').value}\nShip to: ${$('fShip').value}\nLanguage: ${lang}\n\n${$('fMsg').value}${order ? '\n\nOrder:\n' + order : ''}`;
  location.href = `mailto:${S.email}?subject=${encodeURIComponent('Wholesale order request: ' + $('fStore').value)}&body=${encodeURIComponent(body)}`;
  st.className = 'form-status';
  st.textContent = t('f.ok', {e: S.email});
});
/* the round WhatsApp button (phones) steps aside where it would cover order buttons or repeat a WhatsApp link */
const fab = document.querySelector('.wa-fab'), over = new Set();
const watch = new IntersectionObserver(es => { es.forEach(e => over[e.isIntersecting ? 'add' : 'delete'](e.target)); fab.classList.toggle('off', over.size > 0); });
document.querySelectorAll('.hero,.stock,.contact').forEach(e => watch.observe(e));

if (location.hash === '#cart') openDrawer(true);   // product pages link to the cart this way
}
