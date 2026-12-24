# Gölge Koltuk

**Otobüste hangi tarafa oturursan güneş yemezsin?** → https://deenizacar.github.io/golge-koltuk/

![Gölge Koltuk, İstanbul - Antalya](docs/masaustu.png)

Nereden, nereye ve saat kaçta gittiğini seçiyorsun; site "sağa otur" ya da "sola otur" diyor. 3B otobüste ışığın koltuklara düşüşünü yolculuğun her anı için görebiliyorsun. Kışın tersini de seçebilirsin: "Güneş istiyorum".

## Nasıl çalışıyor
- 81 il, 8 tatil yeri ve 32 ara noktadan oluşan sadeleştirilmiş bir yol ağında en kısa yol bulunur.
- Yolun her 3 dakikası için otobüsün konumu, yönü ve güneşin gökyüzündeki yeri hesaplanır.
- Hangi yan camdan daha çok ışık giriyorsa öbür taraf önerilir.

Hepsi tarayıcıda çalışır: sunucu, API anahtarı ve takip yok.

## Sınırları
Yol ağı gerçek karayolunun yaklaşık hâlidir, ortalama hız 78 km/s kabul edilir. Mola, trafik, bulut, dağ gölgesi ve küçük virajlar hesaba katılmaz.

## Geliştirme
Derleme adımı yok. Klasörü bir yerel sunucuyla aç, testler için `npm test`.

Kod Claude Code ile yazıldı. 3B: [three.js](https://threejs.org) (MIT). Yazı tipi: Barlow (OFL).
