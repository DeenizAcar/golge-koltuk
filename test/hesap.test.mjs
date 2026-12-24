import test from 'node:test';
import assert from 'node:assert/strict';
import { YERLER, gunes, trMs, rota, yolculuk } from '../hesap.js';

const yakin = (a, b, t, ad) => assert.ok(Math.abs(a - b) <= t, `${ad}: ${a} ~ ${b}`);

test('güneş: gündönümlerinde öğle yüksekliği geometriyle aynı', () => {
  const enYuksek = (gun) => {
    let e = { alt: -90 };
    for (let d = 0; d < 1440; d += 2) {
      const g = gunes(trMs(gun, '00:00') + d * 60000, 38.42, 27.14);
      if (g.alt > e.alt) e = { ...g, d };
    }
    return e;
  };
  const yaz = enYuksek('2026-06-21'), kis = enYuksek('2026-12-21');
  yakin(yaz.alt, 90 - 38.42 + 23.44, 0.15, 'yaz');
  yakin(kis.alt, 90 - 38.42 - 23.44, 0.15, 'kış');
  yakin(kis.az, 180, 1, 'öğlen güneş güneyde');
});

test('güneş doğudan doğar, batıdan batar', () => {
  yakin(gunes(trMs('2026-03-20', '07:15'), 38.42, 27.14).az, 90, 5, 'sabah');
  yakin(gunes(trMs('2026-03-20', '19:20'), 38.42, 27.14).az, 270, 5, 'akşam');
});

test('her yerden her yere yol var', () => {
  const ids = Object.keys(YERLER);
  for (const k of ids) assert.ok(rota('ankara', k), k);
});

test('bilinen karayolu mesafelerine yakın (%15)', () => {
  for (const [a, b, km] of [['istanbul', 'ankara', 450], ['izmir', 'ankara', 590], ['istanbul', 'izmir', 480], ['ankara', 'antalya', 480], ['ankara', 'trabzon', 730]])
    yakin(rota(a, b).km, km, km * 0.15, a + '-' + b);
});

test('batıya sabah giderken güneş arkada/solda, kuzeye öğleden sonra giderken solda', () => {
  // Antalya -> Afyon kuzeye gider; 16:00'da güneş batıda, yani solda. Gölge sağda.
  assert.equal(yolculuk('antalya', 'afyon', trMs('2026-07-15', '15:30')).golge, 'sag');
  // Aynı yol sabah: güneş doğuda, yani sağda. Gölge solda.
  assert.equal(yolculuk('antalya', 'afyon', trMs('2026-07-15', '07:30')).golge, 'sol');
  // Ters yön ters cevap verir.
  assert.equal(yolculuk('afyon', 'antalya', trMs('2026-07-15', '07:30')).golge, 'sag');
});

test('gece yolculuğunda güneş yok', () => {
  assert.equal(yolculuk('izmir', 'ankara', trMs('2026-12-24', '22:00')).golge, 'gunes-yok');
});
