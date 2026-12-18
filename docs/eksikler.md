# Eksik görseller, eksik veriler ve doğrulanacak noktalar

Sunum bu haliyle yer tutucu içermiyor; aşağıdaki maddeler eksik oldukları için sunumda **kullanılmadı** ya da temkinli ifadeyle yer aldı. Bir madde tamamlandığında ilgili sahne güçlendirilebilir. Sahne numaraları `index.html` içindeki sıraya göredir (O tuşuyla açılan listeyle aynı).

## 1. Sizin müdahalenizi gerektiren görseller

Bu sistemlerin kaynak kodu bu bilgisayarda yok; canlı sistemlere girmedim. Ekran görüntüsü gelirse ilgili sahneye pencere olarak eklenir.

| Sistem | İstenen ekran | Kullanılacağı sahne | Şu anki durum |
|---|---|---|---|
| Bütçe Yönetim Portalı | Bütçe detay sayfası (dört gösterge) | 18 · Dört portal | Yalnızca metin |
| Stok Takip | Ürün listesi ya da raf görünümü; emanet/iade tablosu | 18 · Dört portal | Yalnızca metin |
| Engineer Hub | 3D baskı talep formu; kullanım takibi tablosu | 18 · Dört portal | Yalnızca metin |
| NextLevel Talep | Takım seçimli talep formu; atölye görünümü | 18 · Dört portal | Yalnızca metin |
| Mesai Takip Portalı | Zaman çizelgesi (iş/mola ayrımı görünen) | 15 · Turnike geçişi | Şema |
| Takım Kontrol Portalı | Takım giriş-çıkış ekranı | 15 · Turnike geçişi | Şema |
| Araç Takip | Yeni arayüz (araç kartları) ve varsa eski arayüz | 13 · Hat C | Tek cümle |
| Kapsül Kimlik | Birim ağacı, izin matrisi | 27 · Kapsül Kimlik | Şema |
| Kapsül Portal | Ana sayfa ve asistan penceresi | 23 · Hat E | Tek cümle |
| Geçiş Takip, İSG Risk Analizi, Personel Yönetim, Fazla Mesai | Birer genel görünüm | 13 · Hat C | Tek cümle |
| Mentör Platformu (mentörün kendi ekranları) | Başvurularım, kabul/ret, görüşme planlama | 22 · Mentör | Arayüz kodu bu bilgisayarda yok; sahnede web sitesindeki başvuru formu ve Yönetim Paneli'nin mentörlük bölümü kullanıldı |
| Tarım İdeathonu ve Su Hackathonu siteleri | Ana sayfa | 20 · Kurumsal web | Metin |
| Eski Takım Yönetim Sistemi | Herhangi bir ekran (eski–yeni karşılaştırması için) | 6 · Terminal: neden baştan kuruldu | Tablo |
| Terminal eski sistem arşivi | Arşiv ekranı (yerelde eski veritabanı bağlanmadan açılmıyor) | 26 · Dokümantasyon | Metin |
| Sistem akış diyagramı (A3) | Dosyanın kendisi ya da fotoğrafı | 26 · Dokümantasyon | Haritanın küçültülmüş hali |
| Fotoğraflar | Oryantasyon, BilimFest, TEKNOFEST vb. | İK sahneleri (10–12) | Kullanılmadı |

Kişi, takım adı, e-posta, telefon, plaka ve T.C. kimlik numarası görünen görüntülerde örnek veri ya da bulanıklaştırma gerekir.

## 2. Kullanılan ekran görüntüleri hakkında

- Bütün görüntüler **yerel ortamda, gerçek arayüz kodu ve örnek veriyle** alındı; canlı sistemlere bağlanılmadı. Her ekran sahnesinin altında bu not yazıyor, pencere çubuğunda "örnek veri" etiketi var.
- Görüntülerdeki sayılar (takım sayısı, tutarlar, yanıt sayıları) **gerçek değil**. Sunum metninde bu sayılara atıf yapılmadı.
- Terminal raporlarındaki "ortalama gün" değerleri örnek veri aynı gün üretildiği için 0 görünüyor; kamera bu bölgelere yaklaşmıyor.
- Terminal görüntülerinde sağ üstte yerel test hesabının e-postası (`sunum.admin@…`) küçük olarak görünüyor; gerçek bir kişiye ait değil.
- Yönetim Paneli görüntülerinde sol altta yerel örnek hesabın adı ("Sunum Yönetici") görünüyor; gerçek bir kişi değil. Kullanıcı listesi ve yetki matrisi görüntüleri (örnek hesaplar kurum alan adıyla göründüğü için) sunumda kullanılmadı.
- Kurumsal sitenin canlı ana sayfası yalnızca karşılaştırma için bir kez, giriş yapmadan açıldı (`web-canli-ana-sayfa.png`); sunumda kullanılmadı.
- Satın Alma'nın "önceki tasarım" görüntüleri (`satinalma-eski-*.png`) klasörde duruyor ama sunumda kullanılmadı: iki kopyanın hangisinin daha eski olduğu koddan kesinleşmiyor.
- Canlı sistemlerden gerçek veriyle, anonimleştirilmiş görüntü alınırsa aynı dosya adıyla `assets/screenshots/` klasörüne konması yeterli (1600×1000 oranında, 16:10).

## 3. Raporda olmayan veriler

| Veri | Gerekli olduğu sahne |
|---|---|
| Ocak ve Şubat faaliyetleri (rapor yok) | 10, 12, 25 |
| Yıl toplamı işe giriş ve işten ayrılış; yıl sonu personel sayısı (tam/kısmi zamanlı) | 10 · İşe alım dönemleri |
| Terminal'de kayıtlı takım, üye ve başvuru sayısı | 5 · Terminal |
| Satın Alma ve malzeme: yıl içinde işlenen talep ve kalem sayısı | 17 · Satın Alma |
| Formlar: yayınlanan form ve alınan yanıt sayısı | 21 · Yönetim Paneli |
| Mentör Platformu: başvuru ve tamamlanan görüşme sayısı | 22 · Mentör |
| 2027 planları (raporda yalnızca üç madde var) | 29 · Durum, "Sırada" sütunu |
| Resmî evrak takibi ve arşiv çalışmaları (yalnızca 2025 sunumunda geçiyor) | 26 · Dokümantasyon |

## 4. Doğrulanması gereken varsayımlar

1. **Dört sistemin kuruluş yılı.** Engineer Hub, NextLevel Talep, İSG Risk Analizi ve Mesai Takip 2025 sunumunda yok; raporda 2026'da kuruldukları da yazmıyor. Haritada "kuruluş yılı doğrulanacak" olarak gri-mavi duruyorlar ve "2026'da kurulan 12 sistem" sayısına dahil değiller. Yanıtınıza göre `js/harita.js` içinde `koken: 'belirsiz'` satırları silinir ya da duraklar 2025 tarafına taşınır.
2. **İsim eşleştirmeleri.** "Personel Yönetim Portalı" (2026) = "Personel Bilgi Sistemi" (2025); "Eklem Topluluk Destek Portalı" (2026) = "Topluluk Etkinlik Talep Portalı" (2025) kabul edildi.
3. **2026 kaydı olmayan dört sistem.** MT Doküman Gönderim, Takım Randevu Mail, Takım Değerlendirme ve Mail, Mesai Giriş–Çıkış (Kiosk) için raporda kayıt yok; haritada soluk gösteriliyorlar. Kullanımdan kalktılarsa bunu söylemek daha doğru olur.
4. **Yeni kurumsal web sitesinin durumu.** 18 Aralık'ta kamuya açık ana sayfa (yalnızca okuma) yerel yeni sürümle karşılaştırıldı; tasarım aynı. Haritada bu yüzden "yayında" olarak işaretlendi. Yayına alınma tarihi raporda yazmıyor; eski sitenin görüntüsü olmadığı için eski–yeni karşılaştırması sunumda yok.
5. **Asistanın yanıt süresi (30 sn → 5–8 sn).** Raporda ortalama olarak geçiyor; ölçüm yöntemi yazmıyor. Sunumda "ortalama" sözüyle verildi.
6. **Engineer Hub'daki "%50–80 hızlanma".** Raporda geçiyor ama ölçüme dayanmadığı için sunuma alınmadı.
7. **Geçiş Takip Portalı.** "Gerçek veriyle deneme bekliyor" ifadesi Kasım raporundaki cümleye dayanıyor; cümlenin öznesi açık değil.
8. **Stok Takip'in yayın tarihi.** Haziran'da "oluşturuldu", Temmuz'da alan adı alındı; sunumda Temmuz yazıyor.
9. **"Her ay dönen işler" tablosu (sahne 12).** Yalnızca rapora girilen kayıtları gösteriyor; Mayıs, Temmuz ve Eylül boş. Bu görüntüyü yönetime sunmak istemezseniz sahne tek başına çıkarılabilir.

## 5. Raporda tek sayılan mükerrer kayıtlar

- Haziran 4. hafta web/panel özeti iki kez girilmiş.
- Kasım 2. ve 3. hafta Terminal maddelerinin büyük kısmı aynı.
- Takım adı değişikliği talebi iki ayrı kişinin raporunda yer alıyor.
