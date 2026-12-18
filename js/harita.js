/* ==========================================================================
   SİSTEM HARİTASI — veri + çizim
   Harita bir hat şeması gibi okunur: her hat bir faaliyet alanı, her durak bir
   sistem. Lacivert bölüm 2025 sunumundaki sistemler, amber bölüm 2026 raporunda
   olup 2025 sunumunda yer almayanlar.

   İÇERİĞİ DEĞİŞTİRMEK İÇİN yalnızca aşağıdaki HARITA nesnesini düzenleyin.
     x      : durağın yatay konumu (1920 genişlikte)
     yon    : etiket hattın 'ust'ünde mi 'alt'ında mı
     kayit  : (2025 durakları) 2026 raporunda bu sistemle ilgili kayıt var mı
     rutin  : (2025 durakları) sistem değil, rutin sorumluluk (kare ile çizilir)
     koken  : (2026 durakları) 'belirsiz' → 2025 sunumunda yoktu ama 2026'da kurulduğu
              raporda yazmıyor; amber yerine gri-mavi çizilir
     durum  : (2026 durakları) 'yayinda' | 'test'
     not    : etiketin altındaki küçük açıklama
     ozet   : bölüm açılışındaki hat sahnesinde durağın yanında görünen tek cümle
   ========================================================================== */
(function () {
  'use strict';

  var HARITA = {
    kapsul: { x: 168, ad: 'Kapsül Portal', ozet: 'Asistanın yanıt süresi ortalama 30 saniyeden 5–8 saniyeye indi.' },
    ayrim: 1112,                       /* 2025 | 2026 çizgisi */
    hatlar: [
      { kod: 'A', ad: 'Takımlar', y: 320,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Takım Yönetim Sistemi', ozet: 'Baştan yazıldı; eski adres artık Terminal’e yönlendiriyor.', rutin: true, kayit: true,  not: '↻ Terminal olarak yeniden yazıldı' },
          { x: 506,  yon: 'ust', ad: 'TYS Mobil Uygulama', ozet: 'Yeni servise bağlandı; formları yeniden kuruldu.',    rutin: true, kayit: true },
          { x: 632,  yon: 'alt', ad: 'QR ve Turnike Geçişleri', ozet: 'Geçiş360’a geçildi. 45 takımda 245 kişiye karekod.', rutin: true, kayit: true },
          { x: 758,  yon: 'ust', ad: 'MT Doküman Gönderim',   kayit: false },
          { x: 884,  yon: 'alt', ad: 'Takım Randevu Mail',    kayit: false },
          { x: 1010, yon: 'ust', ad: 'Takım Değerlendirme ve Mail', kayit: false }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Takım Kontrol Portalı', ozet: 'Takımların giriş-çıkışı Geçiş360 verisiyle izleniyor.', durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'Terminal Yönetim Sistemi', ozet: 'Ağustos’ta başladı, Ekim’de canlıya geçti.', durum: 'yayinda', buyuk: true, kimlik: 'terminal' }
        ] },
      { kod: 'B', ad: 'Malzeme · satın alma', y: 455,
        d25: [
          { x: 506,  yon: 'alt', ad: 'TYS Malzeme Portalı', ozet: 'Satın alma kalem bazına indi; sonra Terminal’e taşındı.', kayit: true, not: '→ Terminal’e taşındı' },
          { x: 884,  yon: 'alt', ad: 'Satın Alma ve Talep Portalı', ozet: 'Mükerrer talep engellendi. Aylık numara ve arşiv.', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Engineer Hub Portalı', ozet: '3D baskı talebi ayrı süreç oldu; kullanım takibi eklendi.',  durum: 'yayinda', koken: 'belirsiz' },
          { x: 1390, yon: 'ust', ad: 'Bütçe Yönetim Portalı', ozet: 'Ağustos’ta sıfırdan yazıldı, canlıda.', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Stok Takip', ozet: 'Demirbaş ve sarf takibi; emanet ve iade.',            durum: 'yayinda' },
          { x: 1730, yon: 'ust', ad: 'NextLevel Talep', ozet: 'Takım seçimi, Excel çıktısı. İkinci revize yüklenmeyi bekliyor.',       durum: 'yayinda', koken: 'belirsiz' }
        ] },
      { kod: 'C', ad: 'Personel', y: 590,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Personel Bilgi Sistemi', ozet: 'Telefon ve tablette kullanılır hale geldi.', kayit: true },
          { x: 537,  yon: 'ust', ad: 'Kısmi Zamanlı Mesai Planlama', ozet: 'Arayüz yenilendi; Aralık’ta giriş süresi yönetimi eklendi.', kayit: true },
          { x: 695,  yon: 'alt', ad: 'Fazla Mesai Talep', ozet: 'Telefon ve tablette kullanılır hale geldi.',      kayit: true },
          { x: 852,  yon: 'ust', ad: 'Mesai Giriş–Çıkış (Kiosk)', rutin: true, kayit: false },
          { x: 1010, yon: 'alt', ad: 'Araç Takip', ozet: 'Çoklu araç, kapatılan güvenlik açıkları, muayene hatırlatması.',             kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Mesai Takip Portalı', ozet: 'İş ve mola ayrımı; yeni Geçiş360 altyapısına taşındı.',    durum: 'yayinda', koken: 'belirsiz' },
          { x: 1390, yon: 'alt', ad: 'Geçiş Takip Portalı', ozet: 'Temmuz’da tasarlandı; gerçek veriyle deneme bekliyor.',    durum: 'test', not: 'test' },
          { x: 1560, yon: 'ust', ad: 'İSG Risk Analizi Portalı', ozet: 'Sistemsel sorunlar giderildi.', durum: 'yayinda', koken: 'belirsiz' },
          { x: 1730, yon: 'alt', ad: 'İK Mülakat Değerlendirme', ozet: 'Ön görüşme ve yüz yüze panelleri; Ekim’de yayında.', durum: 'yayinda' }
        ] },
      { kod: 'D', ad: 'Web · topluluk', y: 725,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Kurumsal Web Sitesi', ozet: 'Yeni program sayfaları; ardından ortak servis üzerine yeniden kuruldu.', rutin: true, kayit: true, not: '↻ yeniden kuruldu' },
          { x: 695,  yon: 'ust', ad: 'Su Hackathonu Sitesi', ozet: 'Etkinlik sonrası sayfaya dönüştü.', kayit: true },
          { x: 1010, yon: 'alt', ad: 'Topluluk Etkinlik Talep', ozet: 'Etkinlik notu, aylık süzgeç, yeni durum etiketi.', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Tarım İdeathonu Sitesi', ozet: 'Sıfırdan kuruldu; kendi alt alan adında.', durum: 'yayinda' },
          { x: 1390, yon: 'alt', ad: 'Mentör Platformu', ozet: 'Başvuru, mentör atama, çevrim içi görüşme.',       durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'KTP Yönetim Paneli', ozet: 'Formlar ve başvurular panelden yönetiliyor.',     durum: 'yayinda' },
          { x: 1730, yon: 'alt', ad: 'Yeni Kurumsal Web Sitesi', ozet: 'Ortak servis üzerine kuruldu.', durum: 'test', not: 'test' }
        ] },
      { kod: 'E', ad: 'Ortak katman', y: 860, yeni: true,
        d25: [],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Faaliyet Raporu Portalı', ozet: 'Mart’ta kuruldu; Aralık’ta yıllık PDF çıktısı eklendi.', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Kapsül Kimlik', ozet: 'Kişi, birim ve yetkiler tek yerde. Test yayınında.',           durum: 'test', not: 'test' }
        ] }
    ]
  };
  window.HARITA = HARITA;

  var NS = 'http://www.w3.org/2000/svg';
  function svg(ad, oz) {
    var el = document.createElementNS(NS, ad);
    for (var k in oz) el.setAttribute(k, oz[k]);
    return el;
  }
  function html(ad, sinif, metin) {
    var el = document.createElement(ad);
    if (sinif) el.className = sinif;
    if (metin !== undefined) el.textContent = metin;
    return el;
  }

  function ciz(kap) {
    var etiketli = kap.dataset.harita !== 'fon';
    var cizim = svg('svg', { viewBox: '0 0 1920 1080', 'class': 'h-cizim', 'aria-hidden': 'true' });
    var etiketler = html('div', 'h-etiketler');
    var kx = HARITA.kapsul.x, ilkY = HARITA.hatlar[0].y, sonY = HARITA.hatlar[3].y;
    var sira = 0;

    function hat(d, sinif, from, gecikme) {
      var p = svg('path', { d: d, pathLength: 1, 'class': 'h-hat ' + sinif, 'data-from': from });
      p.style.setProperty('--d', gecikme + 's');
      cizim.appendChild(p);
    }
    function durak(h, d, yeni, i) {
      var from = yeni ? 1 : 0;
      var gecikme = yeni ? 0.35 + i * 0.16 : 0.25 + i * 0.07;
      var r = d.buyuk ? 15 : 10;
      var sinif = 'h-durak ' + (yeni ? 'd26 ' + d.durum : 'd25 ' + (d.kayit ? 'kayitli' : 'kayitsiz')) + (d.buyuk ? ' buyuk' : '') +
        (d.rutin ? ' rutin' : '') + (d.koken === 'belirsiz' ? ' belirsiz' : '');
      if (!yeni && d.kayit) {       /* 3. adımda beliren amber halka */
        var halka = svg('circle', { cx: d.x, cy: h.y, r: 17, 'class': 'h-halka', 'data-from': 2 });
        halka.style.setProperty('--d', (0.1 + (sira % 14) * 0.06) + 's');
        cizim.appendChild(halka);
      }
      var c = d.rutin
        ? svg('rect', { x: d.x - r, y: h.y - r, width: 2 * r, height: 2 * r, rx: 3, 'class': sinif, 'data-from': from })
        : svg('circle', { cx: d.x, cy: h.y, r: r, 'class': sinif, 'data-from': from });
      c.style.setProperty('--d', gecikme + 's');
      cizim.appendChild(c);
      sira++;

      if (!etiketli) return;
      var e = html('div', 'h-etiket ' + d.yon + (yeni ? ' e26' : ' e25') + (d.buyuk ? ' buyuk' : '') + (!yeni && !d.kayit ? ' kayitsiz' : ''));
      e.style.left = d.x + 'px';
      e.style.top = (d.yon === 'ust' ? h.y - (d.buyuk ? 26 : 21) : h.y + (d.buyuk ? 26 : 21)) + 'px';
      e.dataset.from = from;
      e.style.setProperty('--d', (gecikme + 0.1) + 's');
      var ic = html('div', 'ic');
      ic.appendChild(html('span', 'ad', d.ad));
      if (d.not) {
        var n = html('span', 'not', d.not);
        if (!yeni) { n.dataset.from = 2; n.classList.add('sonradan'); }
        ic.appendChild(n);
      }
      if (!yeni && !d.kayit) {
        var y = html('span', 'not sonradan', '2026 kaydı yok'); y.dataset.from = 2; ic.appendChild(y);
      }
      e.appendChild(ic);
      if (d.kimlik) e.id = 'durak-' + d.kimlik;
      etiketler.appendChild(e);
    }

    /* Hatlar (duraklardan önce çizilir ki duraklar üstte kalsın) */
    HARITA.hatlar.forEach(function (h, hi) {
      var son25 = h.d25.length ? h.d25[h.d25.length - 1].x : null;
      var son26 = h.d26[h.d26.length - 1].x;
      if (h.yeni) {
        hat('M' + kx + ' ' + (sonY + 18) + ' V' + (h.y - 26) + ' Q' + kx + ' ' + h.y + ' ' + (kx + 26) + ' ' + h.y + ' H' + son26,
            'h26', 1, 0.5);
      } else {
        hat('M' + (kx + 18) + ' ' + h.y + ' H' + son25, 'h25', 0, hi * 0.08);
        hat('M' + son25 + ' ' + h.y + ' H' + son26, 'h26', 1, hi * 0.1);
      }
    });

    /* Kapsül: tüm hatların çıktığı ana merkez */
    cizim.appendChild(svg('rect', { x: kx - 19, y: ilkY - 19, width: 38, height: sonY - ilkY + 38, rx: 19, 'class': 'h-kapsul', 'data-from': 0 }));
    if (etiketli) {
      var ke = html('div', 'h-kapsul-ad', HARITA.kapsul.ad);
      ke.style.left = kx + 'px'; ke.style.top = ((ilkY + sonY) / 2) + 'px';
      ke.dataset.from = 0;
      etiketler.appendChild(ke);
    }

    HARITA.hatlar.forEach(function (h) {
      h.d25.forEach(function (d, i) { durak(h, d, false, i); });
      h.d26.forEach(function (d, i) { durak(h, d, true, i); });
      if (!etiketli) return;
      var ad = html('div', 'h-hat-ad' + (h.yeni ? ' yeni' : ''));
      ad.innerHTML = '<b>' + h.kod + '</b>' + h.ad;
      ad.style.left = (kx + 34) + 'px'; ad.style.top = (h.y - 14) + 'px';
      ad.dataset.from = h.yeni ? 1 : 0;
      etiketler.appendChild(ad);
    });

    kap.appendChild(cizim);
    if (etiketli) kap.appendChild(etiketler);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-harita]'), ciz);

  /* ------------------------------------------------------------------------
     TEK HAT — bölüm açılışları. <div data-hat="B"></div>
     Hattın durakları tuval boyunca eşit aralıkla dizilir; adlar 0. adımda,
     özet cümleleri 1. adımda belirir.
     ------------------------------------------------------------------------ */
  function hatCiz(kap) {
    var h = null;
    HARITA.hatlar.forEach(function (x) { if (x.kod === kap.dataset.hat) h = x; });
    if (!h) return;
    var Y = 610, X0 = 96, X1 = 1824;
    var liste = [];
    if (h.yeni) liste.push({ ad: HARITA.kapsul.ad, ozet: HARITA.kapsul.ozet, merkez: true });
    h.d25.forEach(function (d) { liste.push({ ad: d.ad, ozet: d.ozet, y25: true, rutin: d.rutin, kayit: d.kayit }); });
    h.d26.forEach(function (d) { liste.push({ ad: d.ad, ozet: d.ozet, durum: d.durum, koken: d.koken, buyuk: d.buyuk }); });
    var n = liste.length, a = 290, b = 1670, ara = n > 1 ? (b - a) / (n - 1) : 0;
    var ilk26 = -1;
    liste.forEach(function (d, i) { d.x = Math.round(a + ara * i); if (ilk26 < 0 && !d.y25 && !d.merkez) ilk26 = i; });
    var gecis = ilk26 > 0 ? (liste[ilk26 - 1].x + liste[ilk26].x) / 2 : (h.yeni ? liste[0].x + 40 : X1);

    var cizim = svg('svg', { viewBox: '0 0 1920 1080', 'class': 'h-cizim', 'aria-hidden': 'true' });
    var e = html('div', 'h-etiketler');
    function yol(d, sinif, gecikme) {
      var p = svg('path', { d: d, pathLength: 1, 'class': 'h-hat ' + sinif, 'data-from': 0 });
      p.style.setProperty('--d', gecikme + 's'); cizim.appendChild(p);
    }
    yol('M' + X0 + ' ' + Y + ' H' + gecis, 'h25', 0.1);
    yol('M' + gecis + ' ' + Y + ' H' + X1, 'h26', 0.9);
    cizim.appendChild(svg('rect', { x: X0 - 19, y: Y - 60, width: 38, height: 120, rx: 19, 'class': 'h-kapsul', 'data-from': 0 }));

    liste.forEach(function (d, i) {
      if (!d.merkez) {
        var r = d.buyuk ? 17 : 12, g = (d.y25 ? 0.3 : 1.0) + i * 0.09;
        var sinif = 'h-durak ' + (d.y25 ? 'd25 ' + (d.kayit ? 'kayitli' : 'kayitsiz') : 'd26 ' + d.durum) +
          (d.buyuk ? ' buyuk' : '') + (d.koken === 'belirsiz' ? ' belirsiz' : '');
        var c = d.rutin
          ? svg('rect', { x: d.x - r, y: Y - r, width: 2 * r, height: 2 * r, rx: 3, 'class': sinif, 'data-from': 0 })
          : svg('circle', { cx: d.x, cy: Y, r: r, 'class': sinif, 'data-from': 0 });
        c.style.setProperty('--d', g + 's'); cizim.appendChild(c);
      }
      var ust = n > 5 ? i % 2 === 0 : false;
      var el = html('div', 'hd ' + (ust ? 'ust' : 'alt') + (d.y25 && !d.kayit ? ' kayitsiz' : '') + (d.merkez ? ' merkez' : ''));
      el.style.left = (d.merkez ? X0 : d.x) + 'px'; el.style.top = Y + 'px';
      var gen = n > 5 ? Math.min(340, Math.round(ara * 2 - 36)) : Math.min(360, Math.round(ara - 36));
      el.style.setProperty('--gen', gen + 'px');
      var ic = html('div', 'ic');
      var tur = d.merkez ? 'merkez' : d.y25 ? (d.rutin ? '2025 · rutin' : '2025') :
        d.koken === 'belirsiz' ? 'kuruluş yılı doğrulanacak' : d.durum === 'test' ? '2026 · test' : '2026';
      var t = html('span', 'tur' + (d.y25 || d.merkez ? '' : d.koken === 'belirsiz' ? ' belirsiz' : ' y26'), tur);
      var ad = html('b', 'ad', d.ad);
      var oz = html('span', 'ozet', d.ozet || (d.y25 && !d.kayit ? '2026 raporunda kayıt yok.' : ''));
      oz.dataset.from = 1; oz.className += ' rv duz'; oz.style.setProperty('--d', (0.05 * i) + 's');
      ic.appendChild(t); ic.appendChild(ad); ic.appendChild(oz);
      el.appendChild(ic);
      el.dataset.from = 0; el.className += ' rv duz'; el.style.setProperty('--d', ((d.y25 || d.merkez ? 0.4 : 1.1) + i * 0.09) + 's');
      e.appendChild(el);
    });
    kap.appendChild(cizim); kap.appendChild(e);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-hat]'), hatCiz);
})();
