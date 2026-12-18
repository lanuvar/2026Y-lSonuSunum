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
   ========================================================================== */
(function () {
  'use strict';

  var HARITA = {
    kapsul: { x: 168, ad: 'Kapsül Portal' },
    ayrim: 1112,                       /* 2025 | 2026 çizgisi */
    hatlar: [
      { kod: 'A', ad: 'Takımlar', y: 320,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Takım Yönetim Sistemi', rutin: true, kayit: true,  not: '↻ Terminal olarak yeniden yazıldı' },
          { x: 506,  yon: 'ust', ad: 'TYS Mobil Uygulama',    rutin: true, kayit: true },
          { x: 632,  yon: 'alt', ad: 'QR ve Turnike Geçişleri', rutin: true, kayit: true },
          { x: 758,  yon: 'ust', ad: 'MT Doküman Gönderim',   kayit: false },
          { x: 884,  yon: 'alt', ad: 'Takım Randevu Mail',    kayit: false },
          { x: 1010, yon: 'ust', ad: 'Takım Değerlendirme ve Mail', kayit: false }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Takım Kontrol Portalı', durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'Terminal Yönetim Sistemi', durum: 'yayinda', buyuk: true, kimlik: 'terminal' }
        ] },
      { kod: 'B', ad: 'Malzeme · satın alma', y: 455,
        d25: [
          { x: 506,  yon: 'alt', ad: 'TYS Malzeme Portalı', kayit: true, not: '→ Terminal’e taşındı' },
          { x: 884,  yon: 'alt', ad: 'Satın Alma ve Talep Portalı', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Engineer Hub Portalı',  durum: 'yayinda', koken: 'belirsiz' },
          { x: 1390, yon: 'ust', ad: 'Bütçe Yönetim Portalı', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Stok Takip',            durum: 'yayinda' },
          { x: 1730, yon: 'ust', ad: 'NextLevel Talep',       durum: 'yayinda', koken: 'belirsiz' }
        ] },
      { kod: 'C', ad: 'Personel', y: 590,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Personel Bilgi Sistemi', kayit: true },
          { x: 537,  yon: 'ust', ad: 'Kısmi Zamanlı Mesai Planlama', kayit: true },
          { x: 695,  yon: 'alt', ad: 'Fazla Mesai Talep',      kayit: true },
          { x: 852,  yon: 'ust', ad: 'Mesai Giriş–Çıkış (Kiosk)', rutin: true, kayit: false },
          { x: 1010, yon: 'alt', ad: 'Araç Takip',             kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Mesai Takip Portalı',    durum: 'yayinda', koken: 'belirsiz' },
          { x: 1390, yon: 'alt', ad: 'Geçiş Takip Portalı',    durum: 'test', not: 'test' },
          { x: 1560, yon: 'ust', ad: 'İSG Risk Analizi Portalı', durum: 'yayinda', koken: 'belirsiz' },
          { x: 1730, yon: 'alt', ad: 'İK Mülakat Değerlendirme', durum: 'yayinda' }
        ] },
      { kod: 'D', ad: 'Web · topluluk', y: 725,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Kurumsal Web Sitesi', rutin: true, kayit: true, not: '↻ yeniden kuruldu' },
          { x: 695,  yon: 'ust', ad: 'Su Hackathonu Sitesi', kayit: true },
          { x: 1010, yon: 'alt', ad: 'Topluluk Etkinlik Talep', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Tarım İdeathonu Sitesi', durum: 'yayinda' },
          { x: 1390, yon: 'alt', ad: 'Mentör Platformu',       durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'KTP Yönetim Paneli',     durum: 'yayinda' },
          { x: 1730, yon: 'alt', ad: 'Yeni Kurumsal Web Sitesi', durum: 'test', not: 'test' }
        ] },
      { kod: 'E', ad: 'Ortak katman', y: 860, yeni: true,
        d25: [],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Faaliyet Raporu Portalı', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Kapsül Kimlik',           durum: 'test', not: 'test' }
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
})();
