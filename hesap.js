// Yol ağı + güneş konumu. DOM'a dokunmaz, Node'da da çalışır.

// id: [ad, enlem, boylam]. Son bölümdeki "ara" noktalar listede görünmez, yolu gerçeğe yaklaştırır.
export const YERLER = {
  adana: ['Adana', 37.0, 35.32], adiyaman: ['Adıyaman', 37.76, 38.28], afyon: ['Afyonkarahisar', 38.76, 30.54],
  agri: ['Ağrı', 39.72, 43.05], aksaray: ['Aksaray', 38.37, 34.03], amasya: ['Amasya', 40.65, 35.83],
  ankara: ['Ankara', 39.93, 32.86], antalya: ['Antalya', 36.89, 30.71], ardahan: ['Ardahan', 41.11, 42.7],
  artvin: ['Artvin', 41.18, 41.82], aydin: ['Aydın', 37.85, 27.84], balikesir: ['Balıkesir', 39.65, 27.88],
  bartin: ['Bartın', 41.64, 32.34], batman: ['Batman', 37.88, 41.13], bayburt: ['Bayburt', 40.26, 40.22],
  bilecik: ['Bilecik', 40.14, 29.98], bingol: ['Bingöl', 38.88, 40.5], bitlis: ['Bitlis', 38.4, 42.11],
  bolu: ['Bolu', 40.73, 31.61], burdur: ['Burdur', 37.72, 30.29], bursa: ['Bursa', 40.19, 29.06],
  canakkale: ['Çanakkale', 40.15, 26.41], cankiri: ['Çankırı', 40.6, 33.62], corum: ['Çorum', 40.55, 34.95],
  denizli: ['Denizli', 37.78, 29.09], diyarbakir: ['Diyarbakır', 37.91, 40.24], duzce: ['Düzce', 40.84, 31.16],
  edirne: ['Edirne', 41.68, 26.56], elazig: ['Elazığ', 38.67, 39.22], erzincan: ['Erzincan', 39.75, 39.49],
  erzurum: ['Erzurum', 39.9, 41.27], eskisehir: ['Eskişehir', 39.78, 30.52], gaziantep: ['Gaziantep', 37.07, 37.38],
  giresun: ['Giresun', 40.91, 38.39], gumushane: ['Gümüşhane', 40.46, 39.48], hakkari: ['Hakkari', 37.58, 43.74],
  hatay: ['Hatay (Antakya)', 36.2, 36.16], igdir: ['Iğdır', 39.92, 44.04], isparta: ['Isparta', 37.76, 30.55],
  istanbul: ['İstanbul', 41.01, 28.98], izmir: ['İzmir', 38.42, 27.14], kmaras: ['Kahramanmaraş', 37.58, 36.93],
  karabuk: ['Karabük', 41.2, 32.63], karaman: ['Karaman', 37.18, 33.22], kars: ['Kars', 40.6, 43.1],
  kastamonu: ['Kastamonu', 41.39, 33.78], kayseri: ['Kayseri', 38.73, 35.49], kilis: ['Kilis', 36.72, 37.12],
  kirikkale: ['Kırıkkale', 39.85, 33.51], kirklareli: ['Kırklareli', 41.74, 27.22], kirsehir: ['Kırşehir', 39.15, 34.17],
  kocaeli: ['Kocaeli (İzmit)', 40.77, 29.94], konya: ['Konya', 37.87, 32.48], kutahya: ['Kütahya', 39.42, 29.98],
  malatya: ['Malatya', 38.35, 38.31], manisa: ['Manisa', 38.61, 27.43], mardin: ['Mardin', 37.31, 40.74],
  mersin: ['Mersin', 36.8, 34.63], mugla: ['Muğla', 37.22, 28.36], mus: ['Muş', 38.73, 41.49],
  nevsehir: ['Nevşehir', 38.62, 34.71], nigde: ['Niğde', 37.97, 34.68], ordu: ['Ordu', 40.98, 37.88],
  osmaniye: ['Osmaniye', 37.07, 36.25], rize: ['Rize', 41.02, 40.52], sakarya: ['Sakarya', 40.77, 30.4],
  samsun: ['Samsun', 41.29, 36.33], sanliurfa: ['Şanlıurfa', 37.16, 38.79], siirt: ['Siirt', 37.93, 41.94],
  sinop: ['Sinop', 42.03, 35.15], sirnak: ['Şırnak', 37.52, 42.46], sivas: ['Sivas', 39.75, 37.02],
  tekirdag: ['Tekirdağ', 40.98, 27.51], tokat: ['Tokat', 40.31, 36.55], trabzon: ['Trabzon', 41.0, 39.72],
  tunceli: ['Tunceli', 39.11, 39.55], usak: ['Uşak', 38.68, 29.41], van: ['Van', 38.49, 43.38],
  yalova: ['Yalova', 40.65, 29.27], yozgat: ['Yozgat', 39.82, 34.81], zonguldak: ['Zonguldak', 41.45, 31.79],
  // tatil yerleri
  alanya: ['Alanya', 36.54, 32.0], ayvalik: ['Ayvalık', 39.32, 26.69], bodrum: ['Bodrum', 37.03, 27.43],
  cesme: ['Çeşme', 38.32, 26.3], fethiye: ['Fethiye', 36.62, 29.12], kusadasi: ['Kuşadası', 37.86, 27.26],
  marmaris: ['Marmaris', 36.85, 28.27], urgup: ['Ürgüp', 38.63, 34.91],
  // ara noktalar
  _bandirma: ['', 40.35, 27.97], _edremit: ['', 39.6, 27.02], _susurluk: ['', 39.91, 28.16], _akhisar: ['', 38.92, 27.84],
  _salihli: ['', 38.48, 28.14], _gebze: ['', 40.8, 29.43], _gerede: ['', 40.8, 32.2], _aksehir: ['', 38.36, 31.42],
  _polatli: ['', 39.58, 32.15], _sivrihisar: ['', 39.45, 31.54], _eregli: ['', 37.51, 34.05], _pozanti: ['', 37.43, 34.87],
  _merzifon: ['', 40.87, 35.46], _silifke: ['', 36.38, 33.93], _korkuteli: ['', 37.07, 30.2], _refahiye: ['', 39.9, 38.77],
  _hopa: ['', 41.39, 41.42], _horasan: ['', 40.04, 42.17], _dogubayazit: ['', 39.55, 44.08], _tatvan: ['', 38.5, 42.28],
  _cizre: ['', 37.33, 42.19], _babaeski: ['', 41.43, 27.09], _kesan: ['', 40.86, 26.63], _gelibolu: ['', 40.41, 26.67],
  _kulu: ['', 39.09, 33.08], _milas: ['', 37.32, 27.78], _soke: ['', 37.75, 27.41], _boyabat: ['', 41.47, 34.77],
  _nurdagi: ['', 37.18, 36.74], _siverek: ['', 37.75, 39.32], _sungurlu: ['', 40.16, 34.37], _mut: ['', 36.64, 33.44],
};

const YOLLAR = `
istanbul _gebze,_gebze kocaeli,kocaeli sakarya,sakarya duzce,duzce bolu,bolu _gerede,_gerede ankara,_gerede karabuk,
_gebze yalova,yalova bursa,istanbul tekirdag,istanbul _babaeski,_babaeski edirne,_babaeski kirklareli,edirne kirklareli,
tekirdag _babaeski,tekirdag _kesan,edirne _kesan,_kesan _gelibolu,_gelibolu canakkale,canakkale _edremit,canakkale _bandirma,
_edremit ayvalik,ayvalik izmir,_edremit balikesir,bursa _bandirma,_bandirma _susurluk,bursa _susurluk,_susurluk balikesir,
balikesir _akhisar,_akhisar manisa,manisa izmir,manisa _salihli,izmir _salihli,_salihli usak,usak afyon,usak kutahya,usak denizli,
izmir cesme,izmir aydin,izmir _soke,_soke kusadasi,kusadasi aydin,_soke aydin,_soke _milas,_milas bodrum,_milas mugla,
aydin denizli,aydin mugla,mugla marmaris,mugla fethiye,marmaris fethiye,mugla denizli,_salihli denizli,fethiye _korkuteli,
_korkuteli antalya,denizli _korkuteli,denizli burdur,denizli afyon,burdur isparta,burdur antalya,isparta antalya,isparta afyon,burdur afyon,
antalya alanya,alanya _silifke,_silifke mersin,_silifke _mut,_mut karaman,antalya konya,alanya konya,isparta _aksehir,
bursa bilecik,sakarya bilecik,bilecik eskisehir,bursa kutahya,bursa eskisehir,eskisehir kutahya,kutahya afyon,kutahya balikesir,
eskisehir _sivrihisar,_sivrihisar _polatli,_polatli ankara,afyon _sivrihisar,afyon _aksehir,_aksehir konya,
ankara _kulu,_kulu konya,_kulu aksaray,konya aksaray,konya karaman,konya _eregli,karaman _eregli,_eregli _pozanti,_eregli nigde,
aksaray nigde,aksaray nevsehir,nigde _pozanti,_pozanti adana,_pozanti mersin,mersin adana,nevsehir urgup,urgup kayseri,nevsehir kayseri,nevsehir nigde,nevsehir kirsehir,
nigde kayseri,ankara kirikkale,ankara cankiri,kirikkale kirsehir,kirsehir kayseri,kirikkale _sungurlu,_sungurlu corum,_sungurlu yozgat,kirikkale yozgat,
yozgat sivas,yozgat kayseri,kirsehir yozgat,corum _merzifon,_merzifon samsun,_merzifon amasya,amasya samsun,amasya tokat,tokat sivas,corum yozgat,
cankiri kastamonu,cankiri corum,_gerede cankiri,karabuk kastamonu,karabuk bartin,karabuk zonguldak,bartin zonguldak,zonguldak duzce,zonguldak _gerede,
kastamonu _boyabat,_boyabat sinop,_boyabat samsun,sinop samsun,samsun ordu,ordu giresun,giresun trabzon,trabzon rize,rize _hopa,_hopa artvin,artvin ardahan,artvin erzurum,
ardahan kars,trabzon gumushane,gumushane bayburt,bayburt erzurum,gumushane _refahiye,ordu sivas,giresun sivas,tokat ordu,
sivas _refahiye,_refahiye erzincan,erzincan erzurum,erzincan tunceli,erzurum _horasan,_horasan kars,_horasan agri,kars igdir,igdir _dogubayazit,_dogubayazit agri,_dogubayazit van,agri van,
erzurum bingol,erzurum mus,tunceli elazig,elazig bingol,bingol mus,mus _tatvan,_tatvan bitlis,_tatvan van,agri _tatvan,bitlis siirt,bitlis batman,van hakkari,hakkari sirnak,sirnak _cizre,sirnak siirt,
_cizre mardin,siirt batman,batman diyarbakir,diyarbakir mardin,diyarbakir elazig,diyarbakir bingol,diyarbakir _siverek,_siverek sanliurfa,_siverek adiyaman,mardin sanliurfa,
elazig malatya,malatya sivas,malatya kayseri,malatya adiyaman,malatya kmaras,kayseri sivas,kayseri kmaras,kayseri adana,adiyaman kmaras,adiyaman gaziantep,adiyaman sanliurfa,
sanliurfa gaziantep,gaziantep kilis,gaziantep _nurdagi,_nurdagi osmaniye,_nurdagi kmaras,_nurdagi hatay,kilis hatay,osmaniye adana,osmaniye hatay,adana hatay
`.replace(/\s*\n\s*/g, '').split(',').filter(Boolean).map((s) => s.trim().split(' '));

const R = Math.PI / 180;
const KIVRIM = 1.2; // kuş uçuşu -> karayolu düzeltmesi
export const HIZ = 78; // km/s, ortalama

export function mesafe(a, b) {
  const [, la1, lo1] = a, [, la2, lo2] = b;
  const h = Math.sin((la2 - la1) * R / 2) ** 2 + Math.cos(la1 * R) * Math.cos(la2 * R) * Math.sin((lo2 - lo1) * R / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export function yon(a, b) {
  const [, la1, lo1] = a, [, la2, lo2] = b, d = (lo2 - lo1) * R;
  return (Math.atan2(Math.sin(d) * Math.cos(la2 * R),
    Math.cos(la1 * R) * Math.sin(la2 * R) - Math.sin(la1 * R) * Math.cos(la2 * R) * Math.cos(d)) / R + 360) % 360;
}

const KOMSU = {};
for (const [a, b] of YOLLAR) {
  if (!YERLER[a] || !YERLER[b]) throw new Error('Bilinmeyen yer: ' + a + ' ' + b);
  const km = mesafe(YERLER[a], YERLER[b]) * KIVRIM;
  (KOMSU[a] ||= []).push([b, km]);
  (KOMSU[b] ||= []).push([a, km]);
}
export const BAGLAR = YOLLAR;

export function rota(bas, son) {
  const uz = { [bas]: 0 }, once = {}, bitti = new Set();
  for (;;) {
    let en = null;
    for (const k in uz) if (!bitti.has(k) && (en === null || uz[k] < uz[en])) en = k;
    if (en === null) return null;
    if (en === son) break;
    bitti.add(en);
    for (const [k, km] of KOMSU[en] || []) {
      const y = uz[en] + km;
      if (!(k in uz) || y < uz[k]) { uz[k] = y; once[k] = en; }
    }
  }
  const yol = [son];
  while (yol[0] !== bas) yol.unshift(once[yol[0]]);
  return { yol, km: uz[son] };
}

// Güneşin yüksekliği ve pusula yönü (derece). NOAA'nın kısa yöntemi, hata ~0,1 derece.
export function gunes(ms, enlem, boylam) {
  const g = ms / 86400000 + 2440587.5 - 2451545;
  const M = (357.529 + 0.98560028 * g) * R;
  const L = (280.459 + 0.98564736 * g) * R;
  const lam = L + (1.915 * Math.sin(M) + 0.02 * Math.sin(2 * M)) * R;
  const eps = (23.439 - 0.00000036 * g) * R;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
  const dek = Math.asin(Math.sin(eps) * Math.sin(lam));
  const saat = (280.46062 + 360.98564737 * g + boylam) * R - ra;
  const f = enlem * R;
  const alt = Math.asin(Math.sin(f) * Math.sin(dek) + Math.cos(f) * Math.cos(dek) * Math.cos(saat));
  const az = Math.atan2(-Math.sin(saat), Math.tan(dek) * Math.cos(f) - Math.sin(f) * Math.cos(saat));
  return { alt: alt / R, az: (az / R + 360) % 360 };
}

// Türkiye saati (UTC+3, yıl boyu sabit)
export const trMs = (tarih, saat) => Date.parse(`${tarih}T${saat}:00+03:00`);

const ADIM = 3; // dakika
export function yolculuk(bas, son, kalkis) {
  const r = rota(bas, son);
  if (!r || r.km === 0) return null;
  const parca = [];
  let top = 0;
  for (let i = 1; i < r.yol.length; i++) {
    const a = YERLER[r.yol[i - 1]], b = YERLER[r.yol[i]], km = mesafe(a, b) * KIVRIM;
    parca.push({ a, b, bas: top, km, yon: yon(a, b) });
    top += km;
  }
  const dk = (top / HIZ) * 60, n = Math.max(2, Math.ceil(dk / ADIM));
  const adimlar = [];
  let sag = 0, sol = 0, sagDk = 0, solDk = 0, gunduz = 0;
  for (let i = 0; i <= n; i++) {
    const km = (top * i) / n;
    const p = parca.find((q) => km <= q.bas + q.km) || parca[parca.length - 1];
    const t = Math.min(1, (km - p.bas) / p.km);
    const la = p.a[1] + (p.b[1] - p.a[1]) * t, lo = p.a[2] + (p.b[2] - p.a[2]) * t;
    const ms = kalkis + (dk * 60000 * i) / n;
    const g = gunes(ms, la, lo);
    const goreli = ((g.az - p.yon + 540) % 360) - 180; // + sağ, - sol
    // Yan camdan giren ışık: güneş ne kadar yandan ve ne kadar alçaksa o kadar çok.
    const guc = g.alt > 1 ? Math.sin(goreli * R) * Math.cos(g.alt * R) : 0;
    const d = dk / n;
    if (g.alt > 1) gunduz += d;
    if (guc > 0) sag += guc * d; else sol -= guc * d;
    if (guc > 0.25) sagDk += d; else if (guc < -0.25) solDk += d;
    adimlar.push({ ms, la, lo, yon: p.yon, alt: g.alt, az: g.az, goreli, guc });
  }
  const enCok = Math.max(sag, sol);
  let golge = 'fark-yok';
  if (enCok < 5) golge = 'gunes-yok';
  else if (Math.abs(sag - sol) / (sag + sol) > 0.12) golge = sag > sol ? 'sol' : 'sag';
  return { ...r, dk, adimlar, sag, sol, sagDk: Math.round(sagDk), solDk: Math.round(solDk), gunduz, golge };
}
