# 2026 Yıl Sonu Sunumu — İçerik ve Sahne Planı

Kaynaklar: 2025 yıl sonu sunumu (18 slayt) ve Faaliyet Raporu Portalı'ndan alınan 2026 yıllık raporu (57 sayfa, Mart–Aralık).
Bu belge sunumun içerik kararlarını kayda geçirir. Güncel eksikler listesi: [eksikler.md](eksikler.md).

## 1. Ana anlatı: "Portaldan platforma"

2025 sunumu tek bir cümleyle özetlenebilir: kâğıt ve e-postayla yürüyen işleri portallara taşıdık. On bir portal, bir etkinlik sitesi ve beş rutin sistem tek tek tanıtılmıştı.

2026 raporu farklı bir şey anlatıyor. Yıl boyunca yapılan işlerin ortak yönü yeni portal eklemekten çok, altyapının niteliğinin değişmesi:

| | 2025 | 2026 |
|---|---|---|
| Altyapı | Google Workspace üzerinde portallar | Kendi sunucumuzda servisler; tek tip yayın düzeni (derle → aktar → yeniden başlat, önceki sürüme geri dönüş) |
| Yetki | Kodda sabit isimler ve e-postalar | Veritabanından okunan roller, izin matrisleri, denetim kayıtları |
| Kalite | Elle deneme | Otomatik testler (63, 24, 214/214), güvenlik incelemeleri |
| Kimlik | Her sistemde ayrı hesap | Kapsül Kimlik: kişi, birim ve yetkilerin tek yerden yönetimi (geliştiriliyor) |
| Hafıza | E-posta ve kâğıtla toplanan raporlar | Faaliyet Raporu Portalı; bu sunumun kaynağı olan rapor oradan çıktı |

Başlık önerisi bu yüzden "Portaldan platforma". Slogan olarak değil, tez olarak duruyor: her bölüm bu geçişin bir kanıtını gösteriyor.

## 2. Yaratıcı konsept: hat şeması

Kapsül'ün sistemleri bir ulaşım hattı şeması gibi çiziliyor. Soldaki dikey kapsül Kapsül Portal'dır ("tek anahtar"); ondan çıkan her hat bir faaliyet alanı, her durak bir sistem. Lacivert bölüm 2025'i, amber bölüm 2026'yı gösterir.

- Sunum bu haritayla açılır ve bölümler arasında haritaya geri döner.
- Her bölüm, haritadaki bir durağa yakınlaşarak başlar; bölüm bitince kamera geri çekilir.
- Alt bilgideki konum satırı hangi hatta olduğumuzu söyler.
- Kasım raporunda ekibin tüm sistemlerin akış diyagramını A3 basıp astığı yazıyor; harita o çalışmanın sahnedeki karşılığı.

Sizin önerdiğiniz fikirlerden kullanılanlar: ekosistem haritası, genelden sisteme yakınlaşma, eski–yeni karşılaştırması, malzeme talebinin hareketli akışı, tarayıcı penceresinde gerçek arayüz, büyük tipografiyle sayılar, İK'nın yaşam döngüsü, rapor–sunum ilişkisi.

Değiştirmeyi önerdiğim nokta: web sitelerinin ve arayüzlerin ekranda sürekli hareket etmesi yerine her bölümde tek bir ekran, tek bir yakınlaşma. Yöneticiler sistemleri tanıyor; ekranı görmek değil, neyin değiştiğini görmek istiyorlar.

## 3. İkinci tur: geri bildirim sonrası ilkeler

**Ekranlar merkeze.** Her bölümün ana sahnesi bir diyagram değil, sistemin kendi ekranı olacak. Aynı kompozisyon tekrarlanmasın diye altı ayrı ekran sahnesi tanımlıyorum; her bölüm bunlardan farklı birini kullanır:

| Tür | Ne yapar | Nerede |
|---|---|---|
| **İçeri giriş** | Durak büyür, tarayıcı penceresine dönüşür, ekran tuvali kaplar; kamera ekranın bir bölgesine yaklaşır | Terminal, Stok Takip |
| **Önce / sonra** | Aynı ekranın iki hali üst üste; ortadaki çizgi kayarak eskiyi yeniye çevirir | Araç Takip, kurumsal web, mesai planlama |
| **İşaretli tur** | Tek ekran sabit kalır; sırayla 3–4 bölge aydınlanır, gerisi kararır, her bölgenin yanında tek cümle | Satın Alma admin paneli, Yönetim Paneli form oluşturucu |
| **Ekran şeridi** | Bir işin 3–4 ekranı yan yana, film şeridi gibi kayar (başvuru → değerlendirme → sonuç) | Terminal başvuru süreci, Mentör Platformu |
| **Pencere duvarı** | Birkaç site aynı anda, farklı boyutlarda pencerelerde; biri öne gelir | Web ve etkinlik siteleri |
| **Belge** | Ekran değil, çıktı: puantaj, bordro, rapor PDF'i, A3 diyagram kâğıt gibi sahneye yerleşir | İnsan kaynakları, dokümantasyon, Faaliyet Raporu |

Ekran görüntüsü gelmeyen sahne kurulmaz; yer tutucuyla sunuma çıkmayız.

**Sayılar.** Üç ayrı sayım tutulur ve birbirine eklenmez:
- 2025 sunumundaki **sistemler** (11 portal + 1 etkinlik sitesi = 12) ve **rutin sorumluluklar** (5).
- Raporda **2026'da kurulduğu açıkça yazan** sistemler (12): Takım Kontrol Portalı, Terminal Yönetim Sistemi, Bütçe Yönetim Portalı, Stok Takip, Geçiş Takip Portalı, İK Mülakat Değerlendirme, Tarım İdeathonu sitesi, Mentör Platformu, KTP Yönetim Paneli, yeni kurumsal web sitesi, Faaliyet Raporu Portalı, Kapsül Kimlik.
- 2025 sunumunda yer almayan ama **kuruluş yılı rapordan anlaşılmayan** sistemler (4): Engineer Hub, NextLevel, İSG Risk Analizi, Mesai Takip. Bunlar haritada ayrı renkte; siz doğrulayana kadar "yeni" sayılmıyor.

Prototipteki harita bu ayrıma göre güncellendi (rutinler kare, kökeni belirsiz olanlar gri-mavi).

**Yönetim perspektifi.** Her sistem sahnesi şu sırayla kurulur: çözülen sorun → bugün işin nasıl yürüdüğü → kanıt (ekran ya da sayı). Teknik terimler (test sayısı, mimari, kütüphane) ana sahnelerden çıkar; gerekiyorsa kapanıştaki "süreklilik" sahnesinde tek satır olur. Prototipteki Terminal sahnesinde test sayıları bu yüzden kaldırılacak ya da "yayına hatasız geçiş" gibi bir sonuca bağlanacak.

Örnek çeviri:

| Teknik ifade | Sunumdaki karşılığı |
|---|---|
| Kalem bazlı durum senkronizasyonu | Stoktan verilen malzeme artık "satın almada" bekliyor görünmüyor |
| Toplu yazma, çift tıklama koruması | Aynı talep iki kez oluşmuyor |
| Önbellekleme, akıllı veri yükleme | Asistan 30 saniye yerine 5–8 saniyede yanıt veriyor |
| Denetim kaydı | Bir tarihi kimin, ne zaman değiştirdiği sorulduğunda cevap var |
| Dinamik form modülü | Yeni bir başvuru formu için yazılım ekibini beklemek gerekmiyor |

**İK ve dokümantasyon.** Tek bir bölüme sıkışmaz; kendi hattı olur ve sunumun ortasında, yazılım bölümlerinin arasında yer alır. Yaklaşık dağılım: yazılım sistemleri 10 sahne, insan kaynakları 4, dokümantasyon ve süreklilik 4, çerçeve (açılış, harita, kapanış) 5.

## 3b. Sahne sıralaması ve süre planı (28 sahne, 30 dakikalık konuşma)

Sunan kişinin 30 dakikası var: yaklaşık 26 dakika anlatım, 4 dakika soru. Kapsül Portal, Terminal kadar yer alsın diye kendi bölümüne (sahne 4–6) kavuştu; yer açmak için beş sahne çıkarıldı (aşağıda). Her sahnenin süresi `index.html` içinde `data-sure` (saniye) olarak duruyor; O tuşuyla açılan listede her sahneye hangi dakikada gelinmesi gerektiği yazıyor, T tuşu sunan kişi için bir sayaç açıyor.

| # | Sahne | Tür | Süre | Başlangıç |
|---|---|---|---|---|
| 1 | Açılış | kapak | 0:30 | 0:00 |
| 2 | Sistem haritası: 2025 → 2026 | harita | 1:15 | 0:30 |
| 3 | Bu yıl ne değişti | karşılaştırma tablosu | 1:00 | 1:45 |
| 4 | Kapsül Portal: her şeyin girdiği kapı | ekran · önce / sonra | 1:30 | 2:45 |
| 5 | Kapsül Portal: 10 projeden 23 projeye | sayı ve liste | 1:00 | 4:15 |
| 6 | Kapsül Portal: Apps Script’ten kendi sunucumuza | tablo ve zaman çizgisi | 1:30 | 5:15 |
| 7 | Hat A · Takımlar ve yarışmalar | bölüm açılışı | 0:30 | 6:45 |
| 8 | Terminal: sistemin içi | ekran · içeri giriş | 1:00 | 7:15 |
| 9 | Terminal: neden baştan kuruldu | tablo ve zaman çizgisi | 1:00 | 8:15 |
| 10 | Bir malzeme talebinin yolu | hareketli akış | 1:00 | 9:15 |
| 11 | İnsan kaynakları: işe alım dönemleri | zaman ekseni ve sayılar | 1:00 | 10:15 |
| 12 | İnsan kaynakları: bir personelin yolu | yaşam döngüsü çizgisi | 1:00 | 11:15 |
| 13 | Hat C · Personel sistemleri | bölüm açılışı | 0:30 | 12:15 |
| 14 | İK’nın günlük araçları | ekran · iki pencere | 1:00 | 12:45 |
| 15 | Bir turnike geçişi, dört sistem *(zaman yoksa atlanır)* | akış şeması | 0:45 | 13:45 |
| 16 | Hat B · Malzeme, satın alma, bütçe | bölüm açılışı | 0:30 | 14:30 |
| 17 | Satın Alma ve Talep Portalı | ekran · işaretli tur | 1:00 | 15:00 |
| 18 | Bütçe, Stok, Engineer Hub, NextLevel | adım adım liste | 1:15 | 16:00 |
| 19 | Hat D · Web ve topluluk | bölüm açılışı | 0:30 | 17:15 |
| 20 | Kurumsal web sitesi | ekran · sayfa içinde gezinti | 1:00 | 17:45 |
| 21 | KTP Yönetim Paneli: formlar | ekran · işaretli tur | 1:00 | 18:45 |
| 22 | Mentör Platformu | ekran · süreç çizgisi | 1:00 | 19:45 |
| 23 | Faaliyet Raporu Portalı | ekran · işaretli tur | 1:15 | 20:45 |
| 24 | Dokümantasyon: kayıt altındaki kurum *(zaman yoksa atlanır)* | belge ve defter | 0:45 | 22:00 |
| 25 | Kapsül Kimlik | şema | 1:00 | 22:45 |
| 26 | Süreklilik *(zaman yoksa atlanır)* | liste | 0:45 | 23:45 |
| 27 | Yıl sonu durumu | üç sütun | 1:00 | 24:30 |
| 28 | Kapanış | kapanış | 0:15 | 25:30 |

Toplam 25:45. "Zaman yoksa atlanır" işaretli üç sahne 2:15 kazandırır.

Ekrandaki metinler 19 Aralık'ta en aza indirildi; ayrıntılar sunan kişi için [konusma-notlari.md](konusma-notlari.md) dosyasında.

**Çıkarılan sahneler** (19 Aralık; içerikleri git geçmişinde, `665a37a` sürümünde duruyor):
- Hat E bölüm açılışı: Portal ve Faaliyet Raporu'nu tek cümleyle geçiyordu; Portal artık kendi bölümünde.
- Bu sunumun kaynağı (57 sayfa): tek cümleye indirilip Faaliyet Raporu sahnesine eklendi.
- İK: her ay dönen işler: tablonun yarısı boştu (eksikler listesinde de çıkarılabilir diye not edilmişti).
- Terminal: bir başvurunun yolu ve “şu malzeme neden gecikti?”: Terminal üç sahneye indi; 5.858 satırlık kayıt bilgisi malzeme akışı sahnesine taşındı.

Eksik görseller, eksik veriler ve doğrulanacak varsayımlar ayrı bir belgede: [eksikler.md](eksikler.md).

## 4. İçerik grupları ve doğrulanmış veriler

Rakamların tamamı rapordan alındı; sayfa numaraları rapor PDF'ine göredir.

**Terminal Yönetim Sistemi** (s. 34–57): servis, web paneli ve mobil uygulama Ağustos'ta sıfırdan başladı; test ortamı Ağustos sonunda, canlı yayın Ekim'de. Hesap artık kişiye ait; sezon, katalog, başvuru aşamaları, ön başvuru, itiraz, denetim kaydı, eski sistem arşivi (2025–2026). Testler: 63 (kayıt/giriş), 24 (malzeme akışı), 214/214 (arayüz, birleştirme sonrası). Malzeme kuralları 5.858 satırlık gerçek veriden çıkarıldı.

**Malzeme, satın alma, bütçe, stok** (s. 4, 9–15, 21–25, 27, 31, 42, 57): TYS Malzeme Portalı'nda kalem bazlı satın alma; durum hatasında 99 kayıt düzeltildi, 325 malzeme çapraz kontrol edildi. Satın Alma'da mükerrer kayıt sorunları kök nedeniyle çözüldü, aylık arşiv ve `REQ-2026-06-0001` biçiminde numaralandırma geldi. Bütçe Yönetim Portalı Ağustos'ta sıfırdan yazılıp canlıya alındı. Stok Takip `stock.kapsul.org.tr` adresinde yayında. Engineer Hub'da yanıt süresi %50–80 kısaldı (raporun ifadesi).

**Personel, mesai, geçiş** (s. 3, 9–10, 13, 27–28, 32): Geçiş360 turnike sistemine geçiş; 45 takım için 245 kişiye karekod. Mesai Takip Portalı'nda iş/mola ayrımı, saat düzeltme, üç dilime bölünmüş haftalık e-posta. Araç Takip'te çoklu araç, güvenlik açıklarının kapatılması, muayene hatırlatması (30 ve 7 gün kala).

**İnsan kaynakları** (s. 2–3, 9, 20, 33, 49, 52, 56): Mart'ta 6 personelin işe girişi ve oryantasyonu; Haziran'da Bilim Konya için 9 ön görüşme ve 9 mülakat; Ağustos'ta yaklaşık 25 ön mülakat; Kasım'da 27 görüşme ve 21 işe alım; aylık puantaj, bordro imzaları, yıllık izin kayıtları, Elkart ve karekod tanımlamaları, işten çıkış evrakları; mülakat değerlendirme uygulaması; Ocak–Haziran brifing raporu.

**Web ve topluluk** (s. 5–7, 10–11, 15–19, 21–23, 26–30, 36–38, 46–47): Tarım İdeathonu sitesi sıfırdan; Su Hackathonu sitesi etkinlik sonrası sayfaya dönüştü; eski sitede yeni program ve etkinlik sayfaları, 44 mentör. Ardından ortak bir servis üzerine Yönetim Paneli (`ktpadmin.kapsul.org.tr`), Mentör Platformu (`mentor.kapsul.org.tr`) ve yeni kurumsal site. Dinamik form modülü ile program başvuru formları yazılımcıya gerek kalmadan panelden yönetiliyor.

**Kapsül Portal** (s. 4–5, 10, 29, 54–57 ve Portal ekranı): 2025 sunumunda Portal'ın altında 10 portal vardı, 17 Aralık 2026'da 23 proje var. Apps Script'ten kendi sunucumuza geçen yeni sürüm sunum günü canlıda olacak (Aralık 2026; sunumda adres yazılmıyor); görünümü Kapsül Kimlik ile aynı. Asistan: Mart'ta Geçiş360 bağlandı, Nisan'da yanıt süresi ortalama 30 saniyeden 5–8 saniyeye indi, Temmuz'da yeni Geçiş360 altyapısına ve yeni modele geçti. Haziran'da bildirim sistemi, Ağustos'ta Teknik Gezi yönetim paneli.

**Ortak katman**: Faaliyet Raporu Portalı Mart'ta kuruldu, Aralık'ta yıllık PDF çıktısı eklendi. Kapsül Kimlik Kasım'da başladı; test yayını hazır, TYS ve Stok Takip bağlantısı test dalında.

## 5. Eksik veriler ve doğrulanması gerekenler

**Raporun kapsamı**
- Ocak ve Şubat için rapor yok. Sunumda yıl Mart'tan başlıyor gibi görünecek; bu iki ay için kısa bir not ya da ek bilgi gerekiyor.
- Haziran, Kasım ve Aralık'ta günlük kayıt yok, yalnızca haftalık özetler var. Aralık raporu ayın 17'sine kadar.
- Temmuz'da bir kayıt yarım kalmış ("Ge…", s. 32).

**Mükerrer kayıtlar (tek sayıldı)**
- Haziran, 4. hafta web/panel özeti iki kez girilmiş (s. 23).
- Kasım 2. ve 3. hafta TYS maddelerinin büyük kısmı aynı (s. 53–54).
- Takım adı değişikliği talebi iki ayrı kişinin raporunda yer alıyor (s. 49, 51).

**Haritada varsayım yaptığım noktalar**
- "Personel Yönetim Portalı" (2026) ile "Personel Bilgi Sistemi Portalı" (2025) aynı sistem kabul edildi.
- "Eklem Topluluk Destek Portalı" (2026) ile "Topluluk Etkinlik Talep Portalı" (2025) aynı sistem kabul edildi.
- Engineer Hub, NextLevel, İSG Risk Analizi ve Mesai Takip portalları 2025 sunumunda yok; 2026'da mı kuruldular, yoksa geçen yıl sunuma mı alınmadılar? Doğrulanana kadar haritada "yeni" sayılmıyorlar.
- MT Doküman Gönderim, Takım Randevu Mail, Takım Değerlendirme ve Kiosk için 2026 raporunda kayıt yok. Kullanımda mı, Terminal ve Geçiş360 ile mi yer değiştirdiler?
- Yeni kurumsal web sitesi ve Takım Kontrol Portalı'nın güncel durumu (yayında / test) rapordan kesin çıkmıyor.

**Raporda olmayan, sunumu güçlendirecek veriler**
- Terminal: kayıtlı takım, üye ve başvuru sayısı.
- Satın Alma ve Malzeme: yıl içinde işlenen talep ve kalem sayısı.
- Dinamik formlar: oluşturulan form ve alınan yanıt sayısı.
- İK: yıl sonu personel sayısı (tam/kısmi zamanlı), toplam işe giriş ve çıkış.
- Mentör Platformu: başvuru ve tamamlanan görüşme sayısı.

## 6. Ekran görüntüleri

Görüntüler `assets/screenshots/` klasöründe; 1600×1000 görünüm alanı, 1,5 kat yoğunluk (2400×1500 PNG). Hepsi yerel ortamda, gerçek arayüz koduyla ve örnek veriyle alındı; canlı sistemlere bağlanılmadı, depolarda değişiklik yapılmadı. Her grubun dökümü ve ekran bölgelerinin koordinatları `*-manifest.json` dosyalarında.

- **Terminal:** yerel servis ve arayüz, ayrı bir örnek veritabanı.
- **Kurumsal web, Yönetim Paneli, Mentör:** yerel servis ve arayüzler, ayrı bir örnek veritabanı.
- **Faaliyet Raporu, Mesai Planlama, Satın Alma, Mülakat:** Apps Script arayüz kodu yerelde, sunucu çağrıları örnek veriyle karşılanarak çalıştırıldı.

Alınamayan görüntüler ve nedenleri [eksikler.md](eksikler.md) içinde.

## 7. Teknik yapı

Klasör yapısı, tuşlar ve yedek alma yöntemi kök dizindeki [KULLANIM.md](../KULLANIM.md) dosyasında.
