# Eksik görseller, eksik veriler ve doğrulanacak noktalar

Sunum bu haliyle yer tutucu içermiyor; aşağıdaki maddeler eksik oldukları için sunumda **kullanılmadı** ya da temkinli ifadeyle yer aldı. Bir madde tamamlandığında ilgili sahne güçlendirilebilir. Sahne numaraları `index.html` içindeki sıraya göredir (O tuşuyla açılan listeyle aynı; 28 sahnelik düzen).

## 0. Son durum (19 Aralık 2026)

Sunum bu haliyle kullanılabilir. Açık kalan yalnızca iki iş var:

1. **Sistem akış diyagramı (A3):** gelirse 24. sahnedeki küçük haritanın yerine konacak.
2. **Yeni Portal ana sayfası, canlıdan:** `assets/screenshots/portal-yeni-ana-sayfa.png` aynı adla, 1920×1080 olarak değiştirilmeli. Şu anki test görüntüsü 22 proje gösteriyor, 5. sahne 23 diyor.

Doğrulanamayan tarihler çıkarıldı (Stok Takip'in ayı). Kuruluş yılı bilinmeyen dört sistem haritada "2025 sunumunda yoktu" diye gösteriliyor. Aşağıdaki listeler isteğe bağlı iyileştirmeler ve sunum öncesi hazırlık içindir.

## 1. Sunumu güçlendirebilecek görseller (isteğe bağlı)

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
| Kapsül Kimlik | Birim ağacı, izin matrisi | 25 · Kapsül Kimlik | Şema |
| Geçiş Takip, İSG Risk Analizi, Personel Yönetim, Fazla Mesai | Birer genel görünüm | 13 · Hat C | Tek cümle |
| Mentör Platformu (mentörün kendi ekranları) | Başvurularım, kabul/ret, görüşme planlama | 22 · Mentör | Arayüz kodu bu bilgisayarda yok; sahnede web sitesindeki başvuru formu ve Yönetim Paneli'nin mentörlük bölümü kullanıldı |
| Tarım İdeathonu ve Su Hackathonu siteleri | Ana sayfa | 20 · Kurumsal web | Metin |
| Eski Takım Yönetim Sistemi | Herhangi bir ekran (eski–yeni karşılaştırması için) | 9 · Terminal: neden baştan kuruldu | Tablo |
| Terminal eski sistem arşivi | Arşiv ekranı (yerelde eski veritabanı bağlanmadan açılmıyor) | 24 · Dokümantasyon | Metin |
| Sistem akış diyagramı (A3) | Dosyanın kendisi ya da fotoğrafı | 24 · Dokümantasyon | Haritanın küçültülmüş hali |
| Fotoğraflar | Oryantasyon, BilimFest, TEKNOFEST vb. | İK sahneleri (11–12) | Kullanılmadı |

Kişi, takım adı, e-posta, telefon, plaka ve T.C. kimlik numarası görünen görüntülerde örnek veri ya da bulanıklaştırma gerekir.

### Kapsül Portal ekranları

Sahne 4'te eski Portal (`portal-eski-ana-sayfa.png`, 17 Aralık, canlı) ve yeni Portal (`portal-yeni-ana-sayfa.png`, 19 Aralık, test yayını) kullanılıyor; ikisi de ofis hesabıyla, 1920×1080.

**Canlıya geçince yapılacak:** Yeni Portal'ın ana sayfası canlıdan, aynı hesap ve boyutla yeniden alınıp aynı adla konmalı. Test görüntüsünde "Erişebileceğim Projeler: 22" yazıyor; sahne 5 ise 23 diyor (23'üncü proje canlıda eklenecek).

Gelirse sahneleri güçlendirecek ekranlar (aynı boyut, kişisel veri görünmeden):

| Ekran | Dosya adı | Kullanılacağı sahne |
|---|---|---|
| Asistan penceresi açıkken bir soru ve yanıtı | `portal-asistan.png` | 6 · asistan satırı |
| Proje Yönetimi: proje listesi | `portal-proje-yonetimi.png` | 5 · 10 → 23 |
| Yetki Matrisi ya da Birimler ve Yöneticiler (adlar bulanık) | `portal-yetki-matrisi.png` | 4 · 3. adım |
| Yeni Portal'ın telefon görünümü | `portal-yeni-mobil.png` | 6 · görünüm satırı |

## 2. Kullanılan ekran görüntüleri hakkında

- Bütün görüntüler **yerel ortamda, gerçek arayüz kodu ve örnek veriyle** alındı; canlı sistemlere bağlanılmadı. Her ekran sahnesinin altında bu not yazıyor, pencere çubuğunda "örnek veri" etiketi var.
- Görüntülerdeki sayılar (takım sayısı, tutarlar, yanıt sayıları) **gerçek değil**. Sunum metninde bu sayılara atıf yapılmadı.
- Terminal raporlarındaki "ortalama gün" değerleri örnek veri aynı gün üretildiği için 0 görünüyor; kamera bu bölgelere yaklaşmıyor.
- Terminal görüntülerinde sağ üstte yerel test hesabının e-postası (`sunum.admin@…`) küçük olarak görünüyor; gerçek bir kişiye ait değil.
- Yönetim Paneli görüntülerinde sol altta yerel örnek hesabın adı ("Sunum Yönetici") görünüyor; gerçek bir kişi değil. Kullanıcı listesi ve yetki matrisi görüntüleri (örnek hesaplar kurum alan adıyla göründüğü için) sunumda kullanılmadı.
- Terminal sahnesinin ilk adımı (`terminal-takimlar-canli.png`) canlı Terminal'den, 2027 sezonu; yönetici e-postası, takım ve okul adları bulanıklaştırıldı. Pencere çubuğu adım adım "canlı" / "örnek veri" diye değişiyor.
- Faaliyet Raporu sahnesinin son adımı (`faaliyet-gecmis-raporlar-canli.png`) canlı portaldan, 19 Aralık 2026; kişi adları ve e-postaları bulanıklaştırıldı. Eski örnek veri görüntüsü (`faaliyet-gecmis-raporlar.png`) klasörde duruyor, kullanılmıyor.
- Kurumsal sitenin canlı ana sayfası yalnızca karşılaştırma için bir kez, giriş yapmadan açıldı (`web-canli-ana-sayfa.png`); sunumda kullanılmadı.
- Satın Alma'nın "önceki tasarım" görüntüleri (`satinalma-eski-*.png`) klasörde duruyor ama sunumda kullanılmadı: iki kopyanın hangisinin daha eski olduğu koddan kesinleşmiyor.
- Canlı sistemlerden gerçek veriyle, anonimleştirilmiş görüntü alınırsa aynı dosya adıyla `assets/screenshots/` klasörüne konması yeterli (1600×1000 oranında, 16:10).

## 3. Raporda olmayan veriler

| Veri | Gerekli olduğu sahne |
|---|---|
| Ocak ve Şubat faaliyetleri (rapor yok) | 11 · İşe alım dönemleri |
| Aylık işe alım ve işten ayrılış sayıları (ekranda rapor ifadeleriyle: Mart 6, Kasım 21 rapordan; Eylül 10, Ekim 14 ve Aralık 12 ofisten (raporda Aralık için üç aday geçiyor)); yıl sonu personel sayısı | 11 · İşe alım dönemleri |
| Satın Alma ve malzeme: yıl içinde işlenen talep ve kalem sayısı | 17 · Satın Alma |
| Formlar: yayınlanan form ve alınan yanıt sayısı | 21 · Yönetim Paneli |
| Mentör Platformu: başvuru ve tamamlanan görüşme sayısı | 22 · Mentör |
| 2027 planları (raporda yalnızca üç madde var) | 27 · Durum, "Sırada" sütunu |
| Resmî evrak takibi ve arşiv çalışmaları (yalnızca 2025 sunumunda geçiyor) | 24 · Dokümantasyon |
| Kapsül Portal: Apps Script ve yeni sunucuda sayfa açılış süresi (ölçüm) | 6 · Portal: sunucuya geçiş (şu an "belirgin biçimde hızlandı" deniyor, sayı yok) |
| Kapsül Portal: yeni sürümün canlıya geçtiği gün (sunumda "Aralık 2026, canlıda" yazıyor) | 6 · Portal, 27 · Durum |

## 4. Doğrulanması gereken varsayımlar

1. **Dört sistemin kuruluş yılı.** Engineer Hub, NextLevel Talep, İSG Risk Analizi ve Mesai Takip 2025 sunumunda yok; raporda 2026'da kuruldukları da yazmıyor. Haritada "2025 sunumunda yoktu" olarak gri-mavi duruyorlar ve "2026'da kurulan 12 sistem" sayısına dahil değiller. Yanıtınıza göre `js/harita.js` içinde `koken: 'belirsiz'` satırları silinir ya da duraklar 2025 tarafına taşınır.
2. **İsim eşleştirmeleri.** "Personel Yönetim Portalı" (2026) = "Personel Bilgi Sistemi" (2025); "Eklem Topluluk Destek Portalı" (2026) = "Topluluk Etkinlik Talep Portalı" (2025) kabul edildi.
3. **2026 kaydı olmayan dört sistem.** MT Doküman Gönderim, Takım Randevu Mail, Takım Değerlendirme ve Mail, Mesai Giriş–Çıkış (Kiosk) için raporda kayıt yok; haritada soluk gösteriliyorlar. Kullanımdan kalktılarsa bunu söylemek daha doğru olur.
4. **Yeni kurumsal web sitesinin durumu.** 18 Aralık'ta kamuya açık ana sayfa (yalnızca okuma) yerel yeni sürümle karşılaştırıldı; tasarım aynı. Haritada bu yüzden "yayında" olarak işaretlendi. Yayına alınma tarihi raporda yazmıyor; eski sitenin görüntüsü olmadığı için eski–yeni karşılaştırması sunumda yok.
5. **Asistanın yanıt süresi (30 sn → 5–8 sn).** Raporda ortalama olarak geçiyor; ölçüm yöntemi yazmıyor. Sunumda "ortalama" sözüyle verildi.
6. **Engineer Hub'daki "%50–80 hızlanma".** Raporda geçiyor ama ölçüme dayanmadığı için sunuma alınmadı.
7. **Geçiş Takip Portalı.** Raporda yalnızca Temmuz kaydı var (tasarlandı, geçici API ile denendi, güncellenen API'ye uyarlandı). Güncel durumu ofisten öğrenilmeli. "Gerçek veriyle deneme bekliyor" cümlesi Engineer Hub'a ait; Durum sahnesinde düzeltildi.
8. **Stok Takip'in yayın tarihi.** Haziran'da "oluşturuldu", Temmuz'da alan adı alındı; tarih sunumdan çıkarıldı, yalnızca "yayında" yazıyor.
9. **Portal'daki 23 projenin 2025 ile eşleştirilmesi (sahne 5).** Liste 17 Aralık 2026 tarihli ofis hesabı ekranından alındı. Lacivert gösterilen 8 proje 2025 listesindekilerle aynı kabul edildi (Personel Yönetim = Personel Bilgi Sistemi, Eklem Topluluk Destek = Topluluk Etkinlik Talep, Kapsül Terminal = TYS Malzeme'nin yerine). Takım Randevu Mail ve Takım Değerlendirme portalları bugünkü listede yok.

## 5. Raporda tek sayılan mükerrer kayıtlar

- Haziran 4. hafta web/panel özeti iki kez girilmiş.
- Kasım 2. ve 3. hafta Terminal maddelerinin büyük kısmı aynı.
- Takım adı değişikliği talebi iki ayrı kişinin raporunda yer alıyor.

## 6. Sunumda ofisi zor durumda bırakabilecek noktalar

Sunumdan önce tek tek kontrol edilmeli; soru gelirse cevabı hazır olmalı.

**Sunum günü yanlış görünebilecekler**
1. Yeni Portal görüntüsü testten alındı ve "22 proje" gösteriyor; 5. sahne 23 diyor. Canlıdan yeniden alınmalı.
2. "Yeni Portal canlıda" dört yerde yazıyor (sahne 4, 6, 27 ve haritadaki Portal özeti). Canlıya geçiş kayarsa hepsi yanlış olur.
3. Haritada dört sistem "2025 sunumunda yoktu" (gri-mavi) görünüyor; "ne zaman kuruldu?" sorusunun cevabı hazır olmalı.

**Sayısı olmayan iddialar**
4. Portal'ın hızlandığı söyleniyor ama ölçüm yok ("ne kadar hızlandı?").
5. Asistanın 30 sn → 5–8 sn iyileşmesinin nasıl ölçüldüğü raporda yazmıyor.
6. Terminal'in kullanım sayıları 8. sahnede (2027 sezonu: 206 takım, 811 üye, 38 kurum, canlı ekrandan). Diğer sistemler için (işlenen talep, form yanıtı) sayı yok.

**Kapsamı sorgulanabilecekler**
7. "Apps Script'ten kendi sunucumuza" yalnızca Portal'ın kendisi için geçerli. İçindeki portalların bir kısmı hâlâ Apps Script'te (raporda Mentör Havuzu'nun Apps Script ile çalıştığı yazıyor). Yeni Portal'daki "Yeni sistem" etiketlerinin ne anlama geldiği netleşmeli.
8. Kendi sunucumuza geçince bakım bizde: yedekleme, izleme, sunucu çökerse kim müdahale ediyor? Raporda yedekleme düzeni yazmıyor.
9. 2025'teki dört sistem için 2026 kaydı yok (MT Doküman Gönderim, Takım Randevu Mail, Takım Değerlendirme, Kiosk). Haritada "2026 kaydı yok" diye görünüyorlar; bırakıldılar mı, başka sisteme mi taşındılar?

**Açık işler ve hatalar**
10. Satın Alma–Bütçe: 18 talep, Bütçe Portalı'na eski kod yüklenince yeniden geri döndü (yayın sürecinde hata). Sunumda "18 talep düzeltilecek" olarak görünüyor.
11. Bekleyenler ekranda: NextLevel revizesi, Engineer Hub kullanım takibi denemesi, Kapsül Kimlik, Terminal kısmi teslimat.
12. Güvenlik: Araç Takip'te yetkisiz erişim açıkları vardı; Dinamik Mail Gönderim Portalı'nı 16 şahsi e-posta hesabının gördüğü tespit edildi; bir birimin yetki kaydı bozuktu. Ekranda "yetki kontrolleri sıkılaştırıldı" yazıyor. "Ne kadar süre açıktı, veri dışarı çıktı mı?" sorusuna hazırlıklı olunmalı.

**Kaynak ve görüntüler**
13. Ocak–Şubat raporu yok; Haziran, Kasım, Aralık yalnızca haftalık özet. İK sahnesinde "rapor yok" yazısı görünüyor.
14. Portal dışındaki ekranlar yerel ortamda, örnek veriyle alındı. "Neden canlı sistem değil?" sorulabilir; cevap: kişisel veri.
15. 44+ mentör, Nisan'da web sitesindeki Mentör Havuzu listesinin sayısı; ekrandan kaldırıldı. Platformdaki güncel mentör sayısı varsa eklenebilir.
16. İK'da işten ayrılış sayıları yok; Kasım'daki 21 işe alım "devir hızı" sorusunu getirebilir.
17. `references/` klasöründeki PDF'lerde kişisel e-postalar var; sunum ya da klasör paylaşılırsa bu klasör çıkarılmalı.
