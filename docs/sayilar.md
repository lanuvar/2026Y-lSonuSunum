# Sunumdaki sayılar ve kaynakları

Bu dosya, 2026 Yıl Sonu Değerlendirmesi sunumunda geçen her sayının ne anlama geldiğini ve nereden alındığını sahne sahne listeler. Durum tarihi: 22 Aralık 2026.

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

- **37 uygulama (2. sahne):** Sayı, aşağıdaki envanter listesinden gelir. Drive'daki 29 klasörün hepsi ayrı uygulama olarak sayılmıştır; aralarında eski sürümler (Bütçe Yönetimi ilk sürüm, Stok Takibi, Depo Stok Takip Otomasyonu, TYS Malzeme Portalı) ve arka plan servisleri (Bildirimler, Mail Servisi, Randevu Mail Servisi, Kullanıcı Veri Tabanı, Tüm Takım Bilgileri) vardır.
- **Hedeflenen 10 projenin bugünkü karşılıkları (2. sahne):** 2025 sunumundaki "Takım Randevu Mail" bugünkü "Randevu Mail Servisi", "Takım Değerlendirme ve Mail" bugünkü "Mail Servisi" klasörüyle eşleştirildi. Eşleştirme klasörlerin Ekim 2025'te açılmış olmasına dayanır; ofisçe teyit edilmedi.
- **Portal dışındaki 8 uygulama (2. sahne):** "Portal dışında" burada yalnızca "Drive'daki Canlıdaki Siteler klasöründe proje klasörü yok" demektir.
- **2. ve 5. sahne farklı şeyleri sayar:** 5. sahnedeki 23, Portal ekranında listelenen projedir; 2. sahnedeki 37, klasörü ya da kendi sunucusu olan bütün uygulamalardır.
- **Eylül 10, Ekim 19 ve Aralık 12 işe giriş (10. sahne):** Sayılar ofisin bildirimidir. Çizelgelerde Eylül ve Ekim için giriş dosyası yoktur; Aralık için çizelgelerde 15 kişi görünür, ofis 12 olarak düzeltmiştir.
- **73 işten ayrılış (10. sahne):** Ayrılış listesindeki kayıt sayısıdır; kişi sayısı 72'dir. Bir kişi listede iki ayrı tarihle (Şubat ve Temmuz) yer alır ve iki ayrılış olarak sayılmıştır.
- **~200 CV ve ~160 ön görüşme (10. sahne):** Yıllık raporun haftalık özetlerinden toplanmış yaklaşık değerlerdir.
- **58.047 saat (23. sahne):** Mola düşülmemiştir; saati eksik 311 kayıt toplamda yoktur.
- **329 sürüş kaydı (23. sahne):** Tablodaki satır sayısıdır; kayıtların hepsinin 2026'ya ait olduğu doğrulanmadı.

## Sahne sahne

### 2. sahne — Uygulama haritası

Bu sahnedeki sayılar elle yazılmaz; haritadaki duraklardan (`js/harita.js`) otomatik sayılır. Haritada gördüğünüz her durak bir uygulamadır, sayılar durak sayısına eşittir.

| Sayı | Ne | Kaynak |
|---|---|---|
| 10 | 2026 için hedeflenen proje (haritada lacivert duraklar) | 2025 sunumu |
| 27 | Hedefin üstüne eklenen uygulama: 26 amber durak + Kapsül Portal'ın kendisi | Envanter (aşağıda) |
| 37 | 2027'ye girerken toplam uygulama: 10 + 27 | Hesap |
| 29 | Portal için açılan proje: Drive'daki "Canlıdaki Siteler" klasörünün alt klasörleri | Drive, 22 Aralık 2026 |
| 8 | Bu klasörde yeri olmayan uygulama (haritada halkalı duraklar) | Portal ekranı ve sunumdaki uygulamalar |

Envanter (37 uygulama). H: hedeflenen 10 projeden biri. D: Drive'da proje klasörü var.

| Hat | Uygulama | H | D |
|---|---|---|---|
| Merkez | Kapsül Portal | | D |
| A Takımlar | TYS Malzeme Portalı | H | D |
| A Takımlar | MT Doküman Gönderim | H | |
| A Takımlar | Randevu Mail Servisi (2025 sunumunda: Takım Randevu Mail) | H | D |
| A Takımlar | Mail Servisi (2025 sunumunda: Takım Değerlendirme ve Mail) | H | D |
| A Takımlar | Takım Kontrol Portalı | | D |
| A Takımlar | Tüm Takım Bilgileri | | D |
| A Takımlar | Terminal Yönetim Sistemi | | |
| B Malzeme · Satın Alma | Satın Alma ve Organizasyon Portalı | H | D |
| B Malzeme · Satın Alma | Bütçe Yönetimi Portalı (ilk sürüm) | | D |
| B Malzeme · Satın Alma | Bütçe Yönetim Portalı | | D |
| B Malzeme · Satın Alma | Stok Takibi | | D |
| B Malzeme · Satın Alma | Depo Stok Takip Otomasyonu | | D |
| B Malzeme · Satın Alma | Yeni Stok | | D |
| B Malzeme · Satın Alma | Engineer Hub | | D |
| B Malzeme · Satın Alma | NextLevel | | D |
| C Personel | Personel Yönetim Portalı (2025 sunumunda: Personel Bilgi Sistemi) | H | |
| C Personel | Kısmi Zamanlı Mesai Planlama ve Giriş Portalı | H | D |
| C Personel | Tam Zamanlı Fazla Mesai Talep Portalı | H | D |
| C Personel | Araç Takip Portalı | H | D |
| C Personel | Mesai Yönetim Sistemi | | D |
| C Personel | Tam Zamanlı 2026 Mesai Tablosu | | D |
| C Personel | Geçiş Takip Sistemi | | D |
| C Personel | İSG Risk Analizi | | D |
| C Personel | Mülakat Otomasyon | | |
| C Personel | Personel Kayıt Portalı | | |
| C Personel | Faaliyet Rapor Portalı | | D |
| D Web · Topluluk | Kapsül Eklem Topluluk Destek Programı (2025 sunumunda: Topluluk Etkinlik Talep) | H | D |
| D Web · Topluluk | Teknik Gezi Portalı | | D |
| D Web · Topluluk | Mentör Havuzu | | D |
| D Web · Topluluk | Gelişim Destek | | D |
| D Web · Topluluk | KTP Yönetim Paneli (Portal'da: Web Sitesi Admin Paneli) | | |
| D Web · Topluluk | Kurumsal Web Sitesi | | |
| E Ortak Katman | Kapsül Kimlik | | |
| E Ortak Katman | Kullanıcı Veri Tabanı | | D |
| E Ortak Katman | Bildirimler | | D |
| E Ortak Katman | Mail Otomasyon Portalı (Portal'da: Dinamik Mail Gönderim) | | D |

Envantere alınmayanlar: Tarım İdeathonu ve Su Hackathonu sayfaları (kurumsal web sitesinin parçası sayıldı), Terminal'in mobil uygulaması (Terminal'in parçası sayıldı).

### 5. sahne — Kapsül Portal

| Sayı | Ne | Kaynak |
|---|---|---|
| 10 | 2026 başında Portal'da yer alan proje | 2025 sunumu |
| 23 | Aralık 2026'da Portal'da yer alan proje | Portal'ın 17 Aralık 2026 tarihli ekranı (ofis hesabı) |

4. sahnedeki Portal ekran görüntüsünde "22" görünür; görüntü test yayınından alınmıştır.

### 6. sahne — Hat A açılışı

| Sayı | Ne | Kaynak |
|---|---|---|
| 10 → 23 | Portal'daki proje sayısı | 5. sahne ile aynı |
| 18 Ekim | Terminal'in kullanıma açıldığı gün | Ofis |

### 7. sahne — Terminal

| Sayı | Ne | Kaynak |
|---|---|---|
| 18 Ekim | Terminal'in kullanıma açıldığı gün | Ofis |
| 210 | 2027 sezonu için kayıtlı takım | Canlı ekran (Terminal yönetim ekranı) |
| 827 | Kayıtlı takım üyesi | Canlı ekran |
| 38 | Takımların bağlı olduğu kurum | Canlı ekran |

### 8. sahne — Terminal zaman çizgisi

Temmuz (sıfırdan başlangıç), 18 Ekim (kullanıma açılış) ve Aralık (kısmi teslimat ve satın alma) tarihleri yıllık rapordan ve ofisin bildiriminden alındı.

### 10. sahne — İşe giriş ve işten ayrılış

| Sayı | Ne | Kaynak |
|---|---|---|
| ~200 | Yıl boyunca incelenen CV (Bilim Konya ve Kapsül) | Yıllık rapor, yaklaşık |
| ~160 | Yıl boyunca yapılan ön görüşme | Yıllık rapor, yaklaşık |
| 105 | 2026'da işe giren kişi: çizelgelerden 64 + Eylül, Ekim ve Aralık için bildirilen 41 | Çizelgeler ve ofis |
| 73 | 2026'da işten ayrılış kaydı | Ayrılış listesi |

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
| Aralık | 12 | Ofis | – | Ayrılış listesi |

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
| 210 / 827 / 38 | Terminal: takım, üye, kurum | Canlı ekran (7. sahne ile aynı) |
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
| 18 Ekim | Terminal'in kullanıma açılışı | 7 |
| 210 / 827 / 38 | Terminal: takım, üye, kurum | 7 |
| ~200 / ~160 / 105 / 73 | CV, ön görüşme, işe giriş, işten ayrılış | 10 |
| 1.268 / 9 | Faaliyet raporu kaydı, birim | 15 |
