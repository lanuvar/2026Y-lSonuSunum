# 2026 Yıl Sonu Sunumu — kullanım

## Açmak
`index.html` dosyasına çift tıklayın. Kurulum, internet ya da sunucu gerekmez. Klasörü olduğu gibi taşıyın (USB bellek dahil); `index.html` tek başına çalışmaz, yanındaki `css`, `js`, `fonts` ve `assets` klasörlerine ihtiyaç duyar.

Chrome, Edge, Firefox ve Safari'nin güncel sürümlerinde çalışır. Tam ekran için **F**.

## Tuşlar
| İş | Tuş |
|---|---|
| İleri | → · Boşluk · PageDown · Enter (sunum kumandaları da çalışır) |
| Geri | ← · PageUp · Backspace |
| Tam ekran | F |
| Sahne listesi | O (kapatmak için Esc) |
| Belirli sahneye git | sahne numarası + Enter (örnek: 17 Enter) |
| Ekranı karart | B (herhangi bir tuş geri getirir) |
| İlk / son sahne | Home / End |
| Süre sayacı (yalnızca sunan kişi için; geçen süre · o sahnenin planlanan başlangıcı) | T · sıfırlamak için Shift+T |

## Süre ve konuşma notları
Ekranda yalnızca başlıklar var; her sahnede ne anlatılacağı `docs/konusma-notlari.md` dosyasında.

Sunuma 30 dakika ayrıldı: yaklaşık 26 dakika anlatım, 4 dakika soru. Her sahnenin payı `index.html` içinde `data-sure` (saniye) olarak yazılı. **O** ile açılan listede her sahnenin yanında oraya hangi dakikada gelinmesi gerektiği görünür. Sayaç ilk sahneden çıkınca başlar; plandan bir dakikadan fazla geride kalınırsa amber olur. Geride kalırsanız listede "zaman yoksa atlanır" yazan sahneleri (turnike geçişi, dokümantasyon, süreklilik) numarasıyla atlayabilirsiniz.

Fare hareket ettirilince sağ üstte düğmeler belirir. Dokunmatik ekranda sola/sağa kaydırma çalışır.

## Yedekler
- **Animasyonsuz:** `index.html?sabit`
- **PDF:** Hazır PDF `yedek/2026-yil-sonu-sunumu.pdf` dosyasıdır (25 sayfa, her sahne bir sayfa, PDF'e özel düzen). Sunum değişince yeniden üretmek için `araclar/pdf/` klasöründeki üç betik sırayla çalıştırılır: `yakala.js` (grafik sahnelerin görüntüsü), `uret.py` (sayfalar), `yazdir.js` (PDF). Betikler Playwright ister. Tarayıcıdan almak isterseniz `index.html?yazdir=son` adresini açıp Yazdır → "PDF olarak kaydet" de kullanılabilir.

## İçeriği değiştirmek
- Metinler: `index.html`. Her sahne bir `<section class="sahne">` bloğudur; başında ne olduğu yazıyor.
- Haritadaki sistemler ve bölüm açılışlarındaki tek cümleler: `js/harita.js` içindeki `HARITA` nesnesi.
- Ekran görüntüleri: `assets/screenshots/`. Aynı adla yeni dosya koymak yeterli (16:10, tercihen 2400×1500).
- Bir sahneyi çıkarmak için ilgili `<section>…</section>` bloğunu silin; numaralar kendiliğinden güncellenir.

## Klasör
```
index.html            sahneler ve metinler
css/temel.css         fontlar, renkler, sahne iskeleti
css/sahneler.css      harita, Terminal tablosu, malzeme akışı
css/ekran.css         ekran görüntüsü sahneleri (pencere, kamera, işaret)
css/bolumler.css      diğer sahneler
js/sunum.js           gezinme, adımlar, kamera, yazdırma
js/harita.js          sistem haritasının verisi ve çizimi
fonts/                Archivo, IBM Plex Mono (açık lisanslı)
assets/screenshots/   arayüz görüntüleri ve dökümleri (*-manifest.json)
assets/logos/         Kapsül ve program logoları
assets/belgeler/      yıllık raporun küçültülmüş sayfa görüntüsü
docs/                 içerik planı, eksikler listesi
references/           kaynak PDF'ler (kişisel e-posta içerir; dışarıyla paylaşmayın)
```
