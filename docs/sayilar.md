# Sunumdaki sayılar ve kaynakları

Bu dosya, 2026 Yıl Sonu Değerlendirmesi sunumunda geçen her sayının ne anlama geldiğini ve nereden alındığını sahne sahne listeler. Durum tarihi: 25 Aralık 2026.

Sayfa numarası, bölüm sırası ve adım numarası gibi düzen sayıları (ör. notların başındaki 1, 2, 3) listeye alınmadı. Yıl ve dönem adları (2026, 2027) da veri değildir.

## Kaynakların kısa adları

| Kısa ad | Ne olduğu |
|---|---|
| Yıllık rapor | Ofisin 2026 yıllık faaliyet raporu (`references/` klasöründeki 57 sayfalık PDF), Mart–Aralık |
| 2025 sunumu | 2025 yıl sonu sunumu (`references/` klasöründeki 18 sayfalık PDF) |
| Veri tablosu | İlgili portalın Google Drive'daki veri tablosu; 21 Aralık 2026'da yalnızca okunarak satırları sayıldı |
| Canlı ekran | Ofisin 21 Aralık 2026'da canlı uygulamadan aldığı ekran görüntüsü |
| Çizelgeler | Ofisin 2026 işe giriş çizelgeleri (Excel dosyaları; depoda yer almaz) |
| Ayrılış listesi | Ofisin "İşten Ayrılanlar \| İK" listesi (Excel dosyası; depoda yer almaz) |
| Ofis | Ofisin sunum hazırlanırken doğrudan bildirdiği bilgi |
| Harita | Sunumun kendi uygulama listesi (`js/harita.js`); 2025 sunumu ve yıllık rapordan derlendi |

## Güvenilirliği sınırlı olanlar

Sunumu kullanmadan önce bu maddelerin bilinmesi gerekir.

- **Harita (2. sahne):** Portal içindeki projeler 5. sahnedeki Portal listesinden, Portal dışındaki dört servis ofisin bildiriminden alındı. Portal ekranındaki 23 projenin ikisi ("Kapsül Terminal", "Web Sitesi Admin Paneli") Portal dışındaki servislere açılan girişlerdir; haritada hem Portal hattında hem Portal dışı sütunda görünürler.
- **Eylül 10, Ekim 19 ve Aralık 12 işe giriş (10. sahne):** Sayılar ofisin bildirimidir. Çizelgelerde Eylül ve Ekim için giriş dosyası yoktur; Aralık için çizelgelerde 15 kişi görünür, ofis 12 olarak düzeltmiştir.
- **76 işten ayrılış (10. sahne):** 73'ü ayrılış listesindeki kayıt sayısıdır (72 kişi); Aralık'taki 3 ayrılış listede yoktur, ofisin bildirimidir. Bir kişi listede iki ayrı tarihle (Şubat ve Temmuz) yer alır ve iki ayrılış olarak sayılmıştır.
- **~200 CV ve ~160 ön görüşme (10. sahne):** Yıllık raporun haftalık özetlerinden toplanmış yaklaşık değerlerdir.
- **58.047 saat (23. sahne):** Mola düşülmemiştir; saati eksik 311 kayıt toplamda yoktur.
- **329 sürüş kaydı (23. sahne):** Tablodaki satır sayısıdır; kayıtların hepsinin 2026'ya ait olduğu doğrulanmadı.
- **Personel Yönetim Portalı:** 12. ve 24. sahnede bu adla geçer. 2. sahnedeki haritada ve 5. sahnedeki yıl başı listesinde aynı uygulama yıl başındaki adıyla (Personel Bilgi Sistemi) durur.

## Sahne sahne

### 2. sahne — Uygulama haritası

Bu sahnedeki sayılar elle yazılmaz; haritadaki kartlardan (`js/harita.js`, DIKEY listesi) otomatik sayılır.

| Sayı | Ne | Kaynak |
|---|---|---|
| 10 | 2026 başında Kapsül Portal'daki proje (Portal hatlarındaki lacivert kenarlı kartlar) | 2025 sunumu (5. sahne ile aynı) |
| 15 | 2026'da Portal'a eklenen proje (Portal hatlarındaki amber kenarlı kartlar) | Portal'ın 17 Aralık 2026 tarihli ekranı |
| 23 | Bugün Kapsül Portal'daki proje: yıl başındaki 10'dan süren 8 + eklenen 15 | Portal'ın 17 Aralık 2026 tarihli ekranı (5. sahne ile aynı) |
| 4 | Portal dışında, kendi sunucusunda çalışan servis: Terminal Yönetim Sistemi, Yeni Kurumsal Web Sitesi, KTP Yönetim Paneli, Kapsül Kimlik | Ofis |

Yıl başındaki 10 projeden bugün Portal'da ayrı proje olarak bulunmayan ikisi: Takım Randevu Mail, Takım Değerlendirme ve Mail.

Portal dışı sütunun 2026 başı bölümündeki duraklar (Takım Yönetim Sistemi, TYS Mobil Uygulama, QR ve Turnike Geçişleri, Mesai Giriş–Çıkış (Kiosk), Kurumsal Web Sitesi, Su Hackathonu Sitesi) 2025 sunumundan alındı; sayılara dahil değildir.

### 5. sahne — Kapsül Portal

| Sayı | Ne | Kaynak |
|---|---|---|
| 10 | 2026 başında Portal'da yer alan proje | 2025 sunumu |
| 23 | Aralık 2026'da Portal'da yer alan proje | Portal'ın 17 Aralık 2026 tarihli ekranı (ofis hesabı) |

4. sahnedeki Portal ekran görüntüsünde "22" görünür; görüntü test yayınından alınmıştır.

### 6. sahne — Kapsül Kimlik

| Sayı | Ne | Kaynak |
|---|---|---|
| 74 | Aktif kişi | Canlı ekran (Kimlik genel bakış), 25 Aralık 2026 |
| 22 / 52 | Tam zamanlı / yarı zamanlı kişi | Canlı ekran |
| 2 | Kurum (Kapsül Teknoloji Platformu, Bilim Konya) | Canlı ekran |
| 4 | Birim | Canlı ekran |
| 15 | Ofis | Canlı ekran |

Aynı ekranda "Uygulama 0" ve "rol alabilen 18 kişinin hiçbir rolü yok" bilgisi de görünür; sunum metninde kullanılmadı.

### 7. sahne — Hat A açılışı

| Sayı | Ne | Kaynak |
|---|---|---|
| 245 | Geçiş360 üzerinden karekod verilen kişi | Yıllık rapor |
| 10 → 23 | Portal'daki proje sayısı | 5. sahne ile aynı |
| 18 Ekim | Terminal'in kullanıma açıldığı gün | Ofis |

### 8. sahne — Terminal

| Sayı | Ne | Kaynak |
|---|---|---|
| 18 Ekim | Terminal'in kullanıma açıldığı gün | Ofis |
| 210 | 2027 sezonu için kayıtlı takım | Canlı ekran (Terminal yönetim ekranı) |
| 827 | Kayıtlı takım üyesi | Canlı ekran |
| 38 | Takımların bağlı olduğu kurum | Canlı ekran |

### 9. sahne — Terminal zaman çizgisi

Temmuz (sıfırdan başlangıç), 18 Ekim (kullanıma açılış) ve Aralık (kısmi teslimat ve satın alma) tarihleri yıllık rapordan ve ofisin bildiriminden alındı.

### 10. sahne — İşe giriş ve işten ayrılış

| Sayı | Ne | Kaynak |
|---|---|---|
| ~200 | Yıl boyunca incelenen CV (Bilim Konya ve Kapsül) | Yıllık rapor, yaklaşık |
| ~160 | Yıl boyunca yapılan ön görüşme | Yıllık rapor, yaklaşık |
| 105 | 2026'da işe giren kişi: çizelgelerden 64 + Eylül, Ekim ve Aralık için bildirilen 41 | Çizelgeler ve ofis |
| 76 | 2026'da işten ayrılış: listedeki 73 kayıt + Aralık için bildirilen 3 | Ayrılış listesi ve ofis |

Aylara göre:

| Ay | İşe giriş | Kaynak | İşten ayrılış | Kaynak |
|---|---|---|---|---|
| Ocak | 15 | Çizelgeler | 1 | Ayrılış listesi |
| Şubat | 21 | Çizelgeler | 5 | Ayrılış listesi |
| Mart | 7 | Çizelgeler | 2 | Ayrılış listesi |
| Nisan | 1 | Çizelgeler | 2 | Ayrılış listesi |
| Mayıs | – | – | 1 | Ayrılış listesi |
| Haziran | – | – | 5 | Ayrılış listesi |
| Temmuz | 6 | Çizelgeler | 3 | Ayrılış listesi |
| Ağustos | – | – | 25 | Ayrılış listesi |
| Eylül | 10 | Ofis | 6 | Ayrılış listesi |
| Ekim | 19 | Ofis | 9 | Ayrılış listesi |
| Kasım | 14 | Çizelgeler | 14 | Ayrılış listesi |
| Aralık | 12 | Ofis | 3 | Ofis |

Sayım yöntemi: İşe girişlerde her kişi kimlik numarasına göre bir kez sayıldı; aynı listenin kopyaları ve güncellenmiş sürümleri tek sayıldı. Hem 15 Ocak hem 5 Mart giriş kaydı olan bir kişi bir kez, Mart'ta sayıldı. İşten ayrılışlar ayrılış listesindeki "İşten Çıkış Tarihi" sütununa göre aylara dağıtıldı.

### 12. sahne — Hat C açılışı

Durak açıklamalarındaki tarihler (Mart, Temmuz, Ekim) yıllık rapordan alındı.

### 14. sahne — Bir turnike geçişi

Temmuz (Geçiş360 altyapı değişikliği) ve Kasım (Engineer Hub'ın geçişi) tarihleri yıllık rapordan alındı.

### 15. sahne — Faaliyet Raporu Portalı

| Sayı | Ne | Kaynak |
|---|---|---|
| Mart | Portalın kullanılmaya başladığı ay | Yıllık rapor |
| 9 | Rapor gönderen birim | Veri tablosu ("Raporlar" sayfası) |
| 51 | Rapor gönderen kişi | Veri tablosu |
| 1.268 | Rapor kaydı (satır) | Veri tablosu |
| 57 | Yıllık raporun sayfa sayısı | Yıllık rapor PDF'i |

### 17. sahne — Satın Alma ve Talep Portalı

| Sayı | Ne | Kaynak |
|---|---|---|
| 697 | 2026'da açılan talep | Veri tablosu; aylık ve çeyreklik talep sayfalarının toplamı |

Toplamın dökümü: ilk çeyrek 116, Nisan 88, Mayıs 61, Haziran 61, Temmuz 72, Ağustos 64, Eylül 42, Ekim 29, Kasım 132, Aralık 32.

### 18. sahne — Bütçe, Stok, Engineer Hub, NextLevel

| Sayı | Ne | Kaynak |
|---|---|---|
| 418 | Bütçe Yönetim Portalı'ndaki iş | Veri tablosu |
| 7.708 | Bütçe Yönetim Portalı'ndaki kalem | Veri tablosu ("Kalemler" sayfası) |
| 145 | Stok Takip'teki ana ürün | Ofis (Stok Takip ekranındaki sayı) |
| 1.030 | Stok Takip'teki alt ürün | Ofis (Stok Takip ekranındaki sayı) |
| 44 | Engineer Hub talebi | Canlı ekran (Engineer Hub yönetim paneli) |
| 700 | NextLevel talebi | Canlı ekran (NextLevel yönetim paneli) |
| 130 | Teslim edilen NextLevel talebi | Canlı ekran |

### 21. sahne — KTP Yönetim Paneli

| Sayı | Ne | Kaynak |
|---|---|---|
| 22 | Paneldeki etkinlik (20'si yayında) | Canlı ekran (gösterge paneli) |
| 17 | Paneldeki form | Canlı ekran |
| 10 | Yayında olan form | Canlı ekran |
| 3.306 | Formlara gelen toplam yanıt | Canlı ekran |
| 147 | "Bize Ulaşın" üzerinden gelen iletişim mesajı | Canlı ekran |
| 19 | Yönetici hesabı | Canlı ekran (yetki matrisi) |
| 21 | Yetki verilebilen modül | Canlı ekran (yetki matrisi) |

### 22. sahne — Mentör Platformu

Haziran (yayına alınış) tarihi yıllık rapordan alındı.

### 23. sahne — Portallarda dönen iş

| Sayı | Ne | Kaynak |
|---|---|---|
| 210 / 827 / 38 | Terminal: takım, üye, kurum | Canlı ekran (8. sahne ile aynı) |
| 168 | Terminal'deki malzeme talebi | Canlı ekran |
| 409 | Bu taleplerdeki ürün | Canlı ekran |
| 4.094.133 ₺ | Terminal'de onaylı harcama | Canlı ekran |
| 697 | Satın Alma ve Talep Portalı talebi | Veri tablosu (17. sahne ile aynı) |
| 7.708 / 418 | Bütçe Yönetim: kalem, iş | Veri tablosu (18. sahne ile aynı) |
| 5.567 | Bütçe Yönetim teslim kaydı | Veri tablosu ("Teslimler" sayfası) |
| 700 / 130 | NextLevel: talep, teslim | Canlı ekran (18. sahne ile aynı) |
| 1.030 / 145 | Stok Takip: alt ürün, ana ürün | Ofis (18. sahne ile aynı) |
| 1.268 / 9 / 51 | Faaliyet Raporu: kayıt, birim, kişi | Veri tablosu (15. sahne ile aynı) |
| 8.949 | Mesai Planlama mesai kaydı | Veri tablosu ("VeriGirisleri" sayfası) |
| 121 | Mesai kaydı olan personel | Veri tablosu |
| 58.047 saat | Giriş ve çıkış saati dolu 8.638 kaydın toplam süresi | Veri tablosundan hesap |
| 442 | Fazla mesai talebi | Veri tablosu ("Kayitlar" sayfası) |
| 260 | Onaylanan fazla mesai talebi | Veri tablosu |
| 1.356 saat | Onaylanan fazla mesai taleplerinin toplam süresi | Veri tablosundan hesap |
| 8.261 | Dinamik Mail ile başarıyla gönderilen e-posta | Veri tablosu ("Loglar" sayfası) |
| 33 | Gönderimlerdeki ayrı konu | Veri tablosu |
| 329 | Araç Takip sürüş kaydı | Veri tablosu |
| 68 | Eklem Topluluk Destek etkinlik başvurusu | Veri tablosu |
| 3.306 / 147 | KTP Yönetim Paneli: form yanıtı, iletişim mesajı | Canlı ekran (21. sahne ile aynı) |
| 40 | Teknik Gezi başvurusu | Canlı ekran (panelin başvuru ayarları) |
| 44 | Engineer Hub talebi | Canlı ekran (18. sahne ile aynı) |

Ek bilgi: Dinamik Mail tablosunda toplam 10.831 gönderim denemesi vardır; 2.570'i başarısızdır ve sunumda sayılmamıştır. Fazla mesai taleplerinin 167'si bekliyor durumundadır.

### 24. sahne — 2026'dan 2027'ye özet

Bu sahnede yeni sayı yoktur; hepsi önceki sahnelerden tekrar edilir.

| Sayı | Ne | Asıl geçtiği sahne |
|---|---|---|
| 10 → 23 | Portal'daki proje | 5 |
| 18 Ekim | Terminal'in kullanıma açılışı | 8 |
| 210 / 827 / 38 | Terminal: takım, üye, kurum | 8 |
| ~200 / ~160 / 105 / 76 | CV, ön görüşme, işe giriş, işten ayrılış | 10 |
| 1.268 / 9 | Faaliyet raporu kaydı, birim | 15 |
