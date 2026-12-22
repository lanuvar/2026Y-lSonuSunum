/* ==========================================================================
   UYGULAMA HARİTASI — veri + çizim
   Harita bir hat şeması gibi okunur: her hat bir faaliyet alanı, her durak bir
   uygulama. Lacivert duraklar 2026 için hedeflenen 10 proje, amber duraklar
   hedefin üstüne eklenenlerdir. Kapsül Portal bütün hatların çıktığı merkezdir
   ve o da bir uygulama olarak sayılır.

   İÇERİĞİ DEĞİŞTİRMEK İÇİN yalnızca aşağıdaki HARITA nesnesini düzenleyin.
   Sahnelerdeki sayılar (hedef, eklenen, toplam, Portal projesi, Portal dışı)
   bu listeden otomatik sayılır; elle yazılmaz.
     hedef    : hattın hedeflenen projeleri (2025 yıl sonu sunumundaki 10 proje)
     eklenen  : 2026'da hedefin üstüne eklenenler
     disarida : true ise uygulamanın Drive'daki "Canlıdaki Siteler" klasöründe
                proje klasörü yoktur (3. adımda halka ile işaretlenir)
     buyuk    : durak büyük çizilir
     hatDisi  : true ise durak haritada kalır, bölüm açılışındaki hat sahnesinde gösterilmez
     ozet     : bölüm açılışındaki hat sahnesinde durağın yanında görünen tek cümle
   ========================================================================== */
(function () {
  'use strict';

  var HARITA = {
    kapsul: { x: 168, ad: 'Kapsül Portal', ozet: '10 projeden 23 projeye; kendi sunucumuzda.' },
    hatlar: [
      { kod: 'A', ad: 'Takımlar', y: 320,
        hedef: [
          { ad: 'TYS Malzeme Portalı', ozet: 'Terminal’e taşındı.' },
          { ad: 'MT Doküman Gönderim', disarida: true },
          { ad: 'Randevu Mail Servisi' },
          { ad: 'Mail Servisi' }
        ],
        eklenen: [
          { ad: 'Takım Kontrol Portalı', ozet: 'Takımların giriş-çıkışı.' },
          { ad: 'Tüm Takım Bilgileri', hatDisi: true },
          { ad: 'Terminal Yönetim Sistemi', ozet: '18 Ekim’de kullanıma açıldı.', buyuk: true, disarida: true, kimlik: 'terminal' }
        ] },
      { kod: 'B', ad: 'Malzeme · Satın Alma', y: 455,
        hedef: [
          { ad: 'Satın Alma ve Organizasyon', ozet: 'Mükerrer talep bitti.' }
        ],
        eklenen: [
          { ad: 'Bütçe Yönetimi (ilk sürüm)', hatDisi: true },
          { ad: 'Bütçe Yönetim Portalı', ozet: 'Satın alma süreçleri buradan kontrol ediliyor.' },
          { ad: 'Stok Takibi', hatDisi: true },
          { ad: 'Depo Stok Takip Otomasyonu', hatDisi: true },
          { ad: 'Yeni Stok', ozet: 'Demirbaş ve sarf takibi.' },
          { ad: 'Engineer Hub', ozet: '3D baskı talebi ayrıldı.' },
          { ad: 'NextLevel', ozet: 'Takım seçimi, Excel çıktısı.' }
        ] },
      { kod: 'C', ad: 'Personel', y: 590,
        hedef: [
          { ad: 'Personel Yönetim Portalı', ozet: 'Personel kayıtları bu uygulamaya geçti.', disarida: true },
          { ad: 'Kısmi Zamanlı Mesai Planlama', ozet: 'Arayüz yenilendi.' },
          { ad: 'Tam Zamanlı Fazla Mesai Talep', ozet: 'Telefon ve tablette kullanılır hale geldi.' },
          { ad: 'Araç Takip Portalı', ozet: 'Çoklu araç, muayene hatırlatması.' }
        ],
        eklenen: [
          { ad: 'Mesai Yönetim Sistemi', ozet: 'İş ve mola ayrımı.' },
          { ad: 'Tam Zamanlı Mesai Tablosu', hatDisi: true },
          { ad: 'Geçiş Takip Sistemi', ozet: 'Temmuz’da tasarlandı; kullanımda.' },
          { ad: 'İSG Risk Analizi', ozet: 'Uygulamadaki sorunlar giderildi.' },
          { ad: 'Mülakat Otomasyon', ozet: 'Ekim’de yayında.', disarida: true },
          { ad: 'Personel Kayıt Portalı', hatDisi: true, disarida: true },
          { ad: 'Faaliyet Rapor Portalı', ozet: 'Mart’ta kuruldu.' }
        ] },
      { kod: 'D', ad: 'Web · Topluluk', y: 725,
        hedef: [
          { ad: 'Eklem Topluluk Destek', ozet: 'Etkinlik notu, aylık süzgeç.' }
        ],
        eklenen: [
          { ad: 'Teknik Gezi Portalı', ozet: 'Başvurular panelden.' },
          { ad: 'Mentör Havuzu', ozet: 'Başvuru, atama, görüşme.' },
          { ad: 'Gelişim Destek', hatDisi: true },
          { ad: 'KTP Yönetim Paneli', ozet: 'Site, başvuru ve formlar panelden.', disarida: true },
          { ad: 'Kurumsal Web Sitesi', ozet: 'Yeniden kuruldu.', disarida: true }
        ] },
      { kod: 'E', ad: 'Ortak Katman', y: 860, yeni: true,
        hedef: [],
        eklenen: [
          { ad: 'Kapsül Kimlik', ozet: 'Tek hesap, tek yetki.', disarida: true },
          { ad: 'Kullanıcı Veri Tabanı' },
          { ad: 'Bildirimler' },
          { ad: 'Mail Otomasyon Portalı', ozet: '8.261 e-posta, 33 konu.' }
        ] }
    ]
  };

  /* Yerleşim: her hattın durakları (önce hedef, sonra eklenen) tuvale eşit aralıkla dizilir. */
  var SOL = 380, SAG = 1730;
  var SAYI = { hedef: 0, eklenen: 1, disarida: 0 };          /* eklenen 1'den başlar: Kapsül Portal */
  HARITA.hatlar.forEach(function (h) {
    h.d25 = h.hedef; h.d26 = h.eklenen;
    var hepsi = h.d25.concat(h.d26), n = hepsi.length;
    hepsi.forEach(function (d, i) {
      d.x = Math.round(n > 1 ? SOL + i * (SAG - SOL) / (n - 1) : SOL);
      d.yon = i % 2 ? 'ust' : 'alt';
      d.durum = 'yayinda';
      if (d.disarida) SAYI.disarida++;
    });
    SAYI.hedef += h.d25.length; SAYI.eklenen += h.d26.length;
  });
  SAYI.toplam = SAYI.hedef + SAYI.eklenen;
  SAYI.portal = SAYI.toplam - SAYI.disarida;
  HARITA.sayi = SAYI;
  window.HARITA = HARITA;
  /* Sahnelerdeki sayılar: <b data-sayi="toplam"></b> */
  Array.prototype.forEach.call(document.querySelectorAll('[data-sayi]'), function (el) {
    var v = SAYI[el.dataset.sayi];
    if (v !== undefined) el.textContent = v;
  });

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
      var sinif = 'h-durak ' + (yeni ? 'd26 ' + d.durum : 'd25') + (d.buyuk ? ' buyuk' : '');
      if (d.disarida) {             /* 3. adımda beliren halka: Portal proje klasörü dışındaki uygulama */
        var halka = svg('circle', { cx: d.x, cy: h.y, r: d.buyuk ? 23 : 17, 'class': 'h-halka' + (yeni ? ' y' : ''), 'data-from': 2 });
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
      var e = html('div', 'h-etiket ' + d.yon + (yeni ? ' e26' : ' e25') + (d.buyuk ? ' buyuk' : ''));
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
      e.appendChild(ic);
      if (d.kimlik) e.id = 'durak-' + d.kimlik;
      etiketler.appendChild(e);
    }

    /* Hatlar (duraklardan önce çizilir ki duraklar üstte kalsın) */
    HARITA.hatlar.forEach(function (h, hi) {
      var son26 = h.d26[h.d26.length - 1].x;
      var son25 = h.d25.length ? Math.round((h.d25[h.d25.length - 1].x + h.d26[0].x) / 2) : null;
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

    /* Fon olarak kullanılan harita (1, 24, 28. sahneler) adım taşımaz:
       hepsi ilk adımda görünür, sahneye boş adım eklenmez. */
    if (!etiketli) {
      Array.prototype.forEach.call(cizim.querySelectorAll('[data-from]'), function (el) { el.setAttribute('data-from', '0'); });
    }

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
    h.d25.forEach(function (d) { if (d.hatDisi) return; liste.push({ ad: d.ad, ozet: d.ozet, y25: true }); });
    h.d26.forEach(function (d) { if (d.hatDisi) return; liste.push({ ad: d.ad, ozet: d.ozet, durum: d.durum, koken: d.koken, buyuk: d.buyuk }); });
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
        var sinif = 'h-durak ' + (d.y25 ? 'd25 kayitli' : 'd26 ' + d.durum) +
          (d.buyuk ? ' buyuk' : '') + (d.koken === 'belirsiz' ? ' belirsiz' : '');
        var c = d.rutin
          ? svg('rect', { x: d.x - r, y: Y - r, width: 2 * r, height: 2 * r, rx: 3, 'class': sinif, 'data-from': 0 })
          : svg('circle', { cx: d.x, cy: Y, r: r, 'class': sinif, 'data-from': 0 });
        c.style.setProperty('--d', g + 's'); cizim.appendChild(c);
      }
      var ust = n > 5 ? i % 2 === 0 : false;
      var el = html('div', 'hd ' + (ust ? 'ust' : 'alt') + (d.merkez ? ' merkez' : ''));
      el.style.left = (d.merkez ? X0 : d.x) + 'px'; el.style.top = Y + 'px';
      var gen = n > 5 ? Math.min(340, Math.round(ara * 2 - 36)) : Math.min(360, Math.round(ara - 36));
      el.style.setProperty('--gen', gen + 'px');
      var ic = html('div', 'ic');
      var tur = d.merkez ? 'merkez' : d.y25 ? 'hedef' : 'eklendi';
      var t = html('span', 'tur' + (d.y25 || d.merkez ? '' : d.koken === 'belirsiz' ? ' belirsiz' : ' y26'), tur);
      var ad = html('b', 'ad', d.ad);
      var oz = html('span', 'ozet', d.ozet || '');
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
