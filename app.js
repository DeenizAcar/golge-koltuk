import { YERLER, BAGLAR, yolculuk, trMs } from './hesap.js';

const $ = (id) => document.getElementById(id);
const bas = $('bas'), son = $('son'), tarih = $('tarih'), saat = $('saat'), kaydir = $('kaydir');
const RENK = { sol: '#d9560f', sag: '#b3215e', yok: '#a9bbb8', gece: '#2b4652' };

// --- form
const iller = Object.entries(YERLER).filter(([k]) => k[0] !== '_').sort((a, b) => a[1][0].localeCompare(b[1][0], 'tr'));
for (const s of [bas, son]) s.innerHTML = iller.map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('');
const saatTR = (ms) => new Date(ms).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
const gunTR = (ms) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });

const h = new URLSearchParams(location.hash.slice(1));
bas.value = YERLER[h.get('n')] ? h.get('n') : 'izmir';
son.value = YERLER[h.get('v')] ? h.get('v') : 'ankara';
tarih.value = /^\d{4}-\d\d-\d\d$/.test(h.get('t') || '') ? h.get('t') : gunTR(Date.now());
saat.value = /^\d\d:\d\d$/.test(h.get('s') || '') ? h.get('s') : '10:00';
let mod = h.get('m') === 'gunes' ? 'gunes' : 'golge';

let y = null, oynuyor = false, sahne = null;

// --- harita: 81 il noktası + yollar, rota güneşin geldiği tarafa göre renkli
const P = (la, lo) => [(lo - 25.7) * 0.777 * 26.5, (42.35 - la) * 26.5];
function haritaCiz() {
  const cizgi = BAGLAR.map(([a, b]) => { const p = P(YERLER[a][1], YERLER[a][2]), q = P(YERLER[b][1], YERLER[b][2]); return `M${p.map((n) => n.toFixed(1))}L${q.map((n) => n.toFixed(1))}`; }).join('');
  const nokta = iller.map(([, v]) => { const p = P(v[1], v[2]); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.7"/>`; }).join('');
  let yol = '';
  if (y) {
    for (let i = 1; i < y.adimlar.length; i++) {
      const a = y.adimlar[i - 1], b = y.adimlar[i], p = P(a.la, a.lo), q = P(b.la, b.lo);
      yol += `<path d="M${p}L${q}" stroke="${adimRenk(b)}"/>`;
    }
    const uc = (k, yan) => { const v = YERLER[k], p = P(v[1], v[2]); return `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#12323d" stroke="#eef4ee" stroke-width="2"/>`; };
    yol += uc(bas.value) + uc(son.value) + '<circle id="arac" r="6.5" fill="#fff" stroke="#12323d" stroke-width="3"/>';
  }
  $('harita').setAttribute('viewBox', '0 0 392 172');
  $('harita').innerHTML = `<path d="${cizgi}" stroke="#d3dfd8" stroke-width="1.2" fill="none"/><g fill="#9fb4ab">${nokta}</g><g stroke-width="5" stroke-linecap="round">${yol}</g>`;
}
const adimRenk = (a) => (a.alt <= 1 ? RENK.gece : a.guc > 0.25 ? RENK.sag : a.guc < -0.25 ? RENK.sol : RENK.yok);

function seritCiz() {
  const c = $('serit'), d = Math.min(devicePixelRatio, 2);
  c.width = c.clientWidth * d; c.height = c.clientHeight * d;
  const g = c.getContext('2d'), n = y ? y.adimlar.length : 0;
  g.fillStyle = RENK.yok; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < n; i++) { g.fillStyle = adimRenk(y.adimlar[i]); g.fillRect(Math.floor((i / n) * c.width), 0, Math.ceil(c.width / n) + 1, c.height); }
}

const sure = (dk) => { dk = Math.round(dk); const s = Math.floor(dk / 60), d = dk % 60; return [s && `${s} saat`, d && `${d} dk`].filter(Boolean).join(' ') || '0 dk'; };
const TARAF = { sol: ['Sola otur', 'Şoförün arkasındaki taraf.'], sag: ['Sağa otur', 'Kapının olduğu taraf.'] };

function hesapla() {
  document.querySelectorAll('[data-mod]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mod === mod));
  const t = $('taraf'), n = $('neden'), ms = trMs(tarih.value, saat.value);
  y = Number.isFinite(ms) && bas.value !== son.value ? yolculuk(bas.value, son.value, ms) : null;
  t.className = 'notr';
  if (!y) {
    t.textContent = bas.value === son.value ? 'Zaten oradasın' : 'Tarih ve saat seç';
    n.textContent = bas.value === son.value ? 'Farklı bir varış seç.' : ''; $('ozet').textContent = '';
    sahne?.taraf(0, mod);
  } else {
    history.replaceState(null, '', '#' + new URLSearchParams({ n: bas.value, v: son.value, t: tarih.value, s: saat.value, m: mod }));
    let sec = null;
    if (y.golge === 'gunes-yok') { t.textContent = 'Fark etmez'; n.textContent = 'Yol boyunca yan camlardan güneş girmiyor.'; }
    else if (y.golge === 'fark-yok') { t.textContent = 'İki taraf da benzer'; n.textContent = `Soldan ${sure(y.solDk)}, sağdan ${sure(y.sagDk)} güneş geliyor.`; }
    else {
      sec = mod === 'golge' ? y.golge : y.golge === 'sol' ? 'sag' : 'sol';
      const diger = sec === 'sol' ? 'sag' : 'sol', ad = { sol: 'solda', sag: 'sağda' };
      t.className = mod; t.textContent = TARAF[sec][0];
      n.textContent = `${TARAF[sec][1]} Burada ${sure(y[sec + 'Dk'])} güneş alırsın, ${ad[diger]} ${sure(y[diger + 'Dk'])}.`;
    }
    sahne?.taraf(sec === 'sol' ? -1 : sec === 'sag' ? 1 : 0, mod);
    const ara = y.yol.filter((k) => k[0] !== '_').slice(1, -1).map((k) => YERLER[k][0]);
    $('ozet').textContent = `Yaklaşık ${Math.round(y.km / 10) * 10} km, ${sure(Math.round(y.dk / 15) * 15)}${ara.length ? ', ' + (ara.length > 4 ? [...ara.slice(0, 4), '…'] : ara).join(', ') + ' üzerinden' : ''}. Mola, trafik ve bulut hesaba katılmaz.`;
  }
  haritaCiz(); seritCiz(); anGoster();
}

function anGoster() {
  if (!y) { $('an').textContent = '--:--'; $('durum').textContent = ''; return; }
  const a = y.adimlar[Math.round((kaydir.value / 1000) * (y.adimlar.length - 1))];
  $('an').textContent = saatTR(a.ms);
  kaydir.setAttribute('aria-valuetext', saatTR(a.ms));
  $('durum').textContent = a.alt <= 1 ? 'Güneş yok' : a.guc > 0.25 ? 'Güneş sağdan vuruyor' : a.guc < -0.25 ? 'Güneş soldan vuruyor'
    : a.alt > 65 ? 'Güneş tepede' : Math.abs(a.goreli) < 90 ? 'Güneş önde' : 'Güneş arkada';
  const p = P(a.la, a.lo), arac = $('arac');
  if (arac) { arac.setAttribute('cx', p[0]); arac.setAttribute('cy', p[1]); }
  sahne?.an(a);
}

// --- olaylar
for (const e of [bas, son, tarih, saat]) e.addEventListener('change', hesapla);
$('form').addEventListener('submit', (e) => e.preventDefault());
$('cevir').onclick = () => { [bas.value, son.value] = [son.value, bas.value]; hesapla(); };
document.querySelectorAll('[data-mod]').forEach((b) => (b.onclick = () => { mod = b.dataset.mod; hesapla(); }));
const oynat = (v) => { oynuyor = v; $('oynat').classList.toggle('calisiyor', v); $('oynat').setAttribute('aria-label', v ? 'Durdur' : 'Oynat'); };
$('oynat').onclick = () => { if (!oynuyor && kaydir.value >= 1000) kaydir.value = 0; oynat(!oynuyor); };
let konum = 0;
kaydir.addEventListener('input', () => { oynat(false); anGoster(); });
let onceki = 0;
requestAnimationFrame(function dongu(t) {
  const dt = Math.min(0.1, (t - onceki) / 1000); onceki = t;
  if (oynuyor && y) {
    if (Math.abs(konum - kaydir.value) > 2) konum = +kaydir.value;
    konum = Math.min(1000, konum + dt * 45); kaydir.value = konum; anGoster();
    if (konum >= 1000) oynat(false);
  } else konum = +kaydir.value;
  requestAnimationFrame(dongu);
});
addEventListener('resize', seritCiz);
addEventListener('beforeunload', (e) => e.preventDefault()); // "çıkmak istiyor musunuz?"

hesapla();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) oynat(true);
import('./sahne.js').then(({ sahneKur }) => { sahne = sahneKur($('sahne')); hesapla(); sahne.hemen(); })
  .catch((e) => { console.error(e); document.body.classList.add('sahnesiz'); });
