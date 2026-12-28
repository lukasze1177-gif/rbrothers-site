// Dwa dodatki do strony z Lovable: przycisk DOMY POD KLUCZ w menu i scena 3D w zakładce Tarasy.
const B = document.currentScript.dataset.b || '', DOMY = document.currentScript.dataset.domy || '/domy-pod-klucz/';
// Czat z Lovable wymaga ich serwera, więc jego przycisk otwiera formularz.
addEventListener('click', e => { if (e.target.closest?.('button[aria-label*="pomocnika"]')) { e.stopPropagation(); e.preventDefault(); location.href = B + '/kontakt/#formularz'; } }, true);
addEventListener('load', () => setTimeout(() => {
  const dodaj = () => {
    for (const nav of document.querySelectorAll('nav.premium-nav, #mobile-navigation')) {
      if (nav.querySelector('.domy-btn')) continue;
      const cel = nav.id === 'mobile-navigation' ? nav.querySelector('div') || nav : nav;
      const a = document.createElement('a');
      a.className = 'domy-btn'; a.href = DOMY; a.textContent = 'Domy pod klucz';
      cel.prepend(a);
    }
    if (location.pathname.replace(/\/$/, '') !== B + '/oferta') return;
    const b = document.querySelector('main section .max-w-7xl');
    if (!b || b.querySelector('taras-3d')) return;
    if (!document.querySelector('script[src$="/taras-3d.js"]')) { const s = document.createElement('script'); s.src = B + '/taras-3d.js'; document.head.append(s); }
    b.classList.add('t3g');
    const e = document.createElement('taras-3d');
    e.innerHTML = '<img slot="kadr" src="' + B + '/taras-3d.jpg" alt="Wizualizacja: dom z oświetlonym drewnianym tarasem o zmierzchu">';
    b.append(e);
  };
  dodaj(); setInterval(dodaj, 250);
}, 600));

// Formularz kontaktowy: wysylka przez FormSubmit na kontakt@rbrothers.pl (kopia _cc na kontakt.rbrothers@gmail.com).
// Przejmuje submit przed handlerem Lovable, ktory zwracal blad wysylki na GitHub Pages.
document.addEventListener('submit', async (e) => {
const f = e.target;
if (!(f instanceof HTMLFormElement) || !f.querySelector('input[type="checkbox"], textarea')) return;
e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
const btn = f.querySelector('button[type="submit"], button:not([type])');
const orig = btn ? btn.textContent : '';
let msg = f.querySelector('[data-form-msg]');
if (!msg) { msg = document.createElement('p'); msg.dataset.formMsg = '1'; msg.setAttribute('role', 'status'); msg.style.cssText = 'margin-top:12px;font-size:14px;line-height:1.5'; f.append(msg); }
const fields = {};
f.querySelectorAll('input, select, textarea').forEach((el) => {
const key = el.name || el.placeholder || el.getAttribute('aria-label') || el.type;
if (!key || el.type === 'submit') return;
fields[key] = el.type === 'checkbox' ? (el.checked ? 'tak' : 'nie') : el.value;
});
fields._subject = 'Nowe zapytanie ze strony rbrothers.pl';
fields._cc = 'kontakt.rbrothers@gmail.com';
fields._template = 'table';
fields._captcha = 'false';
if (btn) { btn.disabled = true; btn.textContent = 'Wysyłanie…'; }
msg.textContent = '';
try {
const r = await fetch('https://formsubmit.co/ajax/kontakt@rbrothers.pl', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fields) });
const d = await r.json().catch(() => ({}));
if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || r.status);
msg.style.color = '#7ee2a0';
msg.textContent = 'Dziękujemy! Zapytanie zostało wysłane. Oddzwonimy w ciągu 24 h.';
f.reset();
} catch (err) {
msg.style.color = '#ff9d9d';
msg.textContent = 'Nie udało się wysłać formularza. Zadzwoń: +48 724 500 111 lub napisz: kontakt@rbrothers.pl.';
} finally { if (btn) { btn.disabled = false; btn.textContent = orig; } }
}, true);

// Gdy formularz Lovable nie jest elementem <form>, przechwyc klikniecie przycisku wysylki.
window.addEventListener('click', async (e) => {
const btn = e.target.closest?.('button');
if (!btn || !/Wyślij zapytanie|Wyślij/.test(btn.textContent || '')) return;
let box = btn;
while (box && !(box.querySelector?.('textarea') && box.querySelector?.('input[type="checkbox"]'))) box = box.parentElement;
if (!box || box.tagName === 'BODY') return;
const req = [...box.querySelectorAll('[required]')];
if (req.some((el) => el.type === 'checkbox' ? !el.checked : !el.value.trim())) return;
e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
const orig = btn.textContent;
let msg = box.querySelector('[data-form-msg]');
if (!msg) { msg = document.createElement('p'); msg.dataset.formMsg = '1'; msg.setAttribute('role', 'status'); msg.style.cssText = 'margin-top:12px;font-size:14px;line-height:1.5'; box.append(msg); }
const fields = {};
box.querySelectorAll('input, select, textarea').forEach((el) => {
const key = el.name || el.placeholder || el.getAttribute('aria-label') || el.type;
if (key && el.type !== 'submit') fields[key] = el.type === 'checkbox' ? (el.checked ? 'tak' : 'nie') : el.value;
});
fields._subject = 'Nowe zapytanie ze strony rbrothers.pl';
fields._cc = 'kontakt.rbrothers@gmail.com';
fields._template = 'table';
fields._captcha = 'false';
btn.disabled = true; btn.textContent = 'Wysyłanie…'; msg.textContent = '';
try {
const r = await fetch('https://formsubmit.co/ajax/kontakt@rbrothers.pl', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fields) });
const d = await r.json().catch(() => ({}));
if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || r.status);
msg.style.color = '#7ee2a0';
msg.textContent = 'Dziękujemy! Zapytanie zostało wysłane. Oddzwonimy w ciągu 24 h.';
} catch (err) {
msg.style.color = '#ff9d9d';
msg.textContent = 'Nie udało się wysłać formularza. Zadzwoń: +48 724 500 111 lub napisz: kontakt@rbrothers.pl.';
} finally { btn.disabled = false; btn.textContent = orig; }
}, true);
