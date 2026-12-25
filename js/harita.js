/* ==========================================================================
   SİSTEM HARİTASI — veri + çizim
   Harita bir hat şeması gibi okunur: her hat bir faaliyet alanı, her durak bir
   sistem. Lacivert bölüm 2026 başındaki sistemler, amber bölüm 2026'da kurulup
   2027 döneminde kullanılacak olanlar.

   İÇERİĞİ DEĞİŞTİRMEK İÇİN yalnızca aşağıdaki HARITA nesnesini düzenleyin.
     x      : durağın yatay konumu (1920 genişlikte)
     yon    : etiket hattın 'ust'ünde mi 'alt'ında mı
     kayit  : (2025 durakları) 2026 raporunda bu sistemle ilgili kayıt var mı
     rutin  : (2025 durakları) sistem değil, rutin sorumluluk (kare ile çizilir)
     durum  : (2026 durakları) 'yayinda' | 'test'
     not    : etiketin altındaki küçük açıklama
     hatDisi: true ise durak haritada kalır, bölüm açılışındaki hat sahnesinde gösterilmez
     ozet   : bölüm açılışındaki hat sahnesinde durağın yanında görünen tek cümle
   ========================================================================== */
(function () {
  'use strict';

  var HARITA = {
    kapsul: { x: 168, ad: 'Kapsül Servisleri', ozet: '10 projeden 23 projeye; kendi sunucumuzda.' },
    ayrim: 1112,                       /* 2025 | 2026 çizgisi */
    hatlar: [
      { kod: 'A', ad: 'Takımlar', y: 320,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Takım Yönetim Sistemi', ozet: 'Terminal olarak baştan yazıldı.', rutin: true, kayit: true,  not: '↻ Terminal olarak yeniden yazıldı' },
          { x: 506,  yon: 'ust', ad: 'TYS Mobil Uygulama', ozet: 'Yeni servise bağlandı.',    rutin: true, kayit: true },
          { x: 632,  yon: 'alt', ad: 'QR ve Turnike Geçişleri', ozet: 'Geçiş360 · 245 kişiye karekod.', rutin: true, kayit: true },
          { x: 758,  yon: 'ust', ad: 'MT Doküman Gönderim',   kayit: false },
          { x: 884,  yon: 'alt', ad: 'Takım Randevu Mail',    kayit: false },
          { x: 1010, yon: 'ust', ad: 'Takım Değerlendirme ve Mail', kayit: false }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Takım Kontrol Portalı', ozet: 'Takımların giriş-çıkışı.', durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'Terminal Yönetim Sistemi', ozet: '18 Ekim’de kullanıma açıldı.', durum: 'yayinda', buyuk: true, kimlik: 'terminal' }
        ] },
      { kod: 'B', ad: 'Malzeme · Satın Alma', y: 455,
        d25: [
          { x: 506,  yon: 'alt', ad: 'TYS Malzeme Portalı', ozet: 'Terminal’e taşındı.', kayit: true, not: '→ Terminal’e taşındı' },
          { x: 884,  yon: 'alt', ad: 'Satın Alma ve Talep Portalı', ozet: 'Mükerrer talep bitti.', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Engineer Hub Portalı', ozet: '3D baskı talebi ayrıldı.',  durum: 'yayinda' },
          { x: 1390, yon: 'ust', ad: 'Bütçe Yönetim Portalı', ozet: 'Satın alma süreçleri buradan kontrol ediliyor.', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Stok Takip', ozet: 'Demirbaş ve sarf takibi.',            durum: 'yayinda' },
          { x: 1730, yon: 'ust', ad: 'NextLevel Talep', ozet: 'Takım seçimi, Excel çıktısı.',       durum: 'yayinda' }
        ] },
      { kod: 'C', ad: 'Personel', y: 590,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Personel Bilgi Sistemi', ozet: 'Personel Yönetim Portalı oldu.', kayit: true },
          { x: 537,  yon: 'ust', ad: 'Kısmi Zamanlı Mesai Planlama', ozet: 'Arayüz yenilendi.', kayit: true },
          { x: 695,  yon: 'alt', ad: 'Fazla Mesai Talep', ozet: 'Telefon ve tablette kullanılır hale geldi.',      kayit: true },
          { x: 852,  yon: 'ust', ad: 'Mesai Giriş–Çıkış (Kiosk)', rutin: true, kayit: false },
          { x: 1010, yon: 'alt', ad: 'Araç Takip', ozet: 'Çoklu araç, muayene hatırlatması.',             kayit: true }
        ],
        d26: [
          { x: 1205, yon: 'ust', ad: 'Mesai Takip Portalı', ozet: 'İş ve mola ayrımı.',    durum: 'yayinda' },
          { x: 1336, yon: 'alt', ad: 'Geçiş Takip Portalı', ozet: 'Temmuz’da tasarlandı; kullanımda.',    durum: 'yayinda' },
          { x: 1467, yon: 'ust', ad: 'İSG Risk Analizi Portalı', ozet: 'Uygulamadaki sorunlar giderildi.', durum: 'yayinda' },
          { x: 1598, yon: 'alt', ad: 'İK Mülakat Değerlendirme', ozet: 'Ekim’de yayında.', durum: 'yayinda' },
          { x: 1730, yon: 'ust', ad: 'Faaliyet Raporu Portalı', ozet: 'Mart’ta kuruldu.', durum: 'yayinda' }
        ] },
      { kod: 'D', ad: 'Web · Topluluk', y: 725,
        d25: [
          { x: 380,  yon: 'alt', ad: 'Kurumsal Web Sitesi', ozet: 'Yeniden kuruldu.', rutin: true, kayit: true, not: '↻ yeniden kuruldu' },
          { x: 695,  yon: 'ust', ad: 'Su Hackathonu Sitesi', hatDisi: true, ozet: 'Etkinlik sonrası sayfaya dönüştü.', kayit: true },
          { x: 1010, yon: 'alt', ad: 'Topluluk Etkinlik Talep', ozet: 'Etkinlik notu, aylık süzgeç.', kayit: true }
        ],
        d26: [
          { x: 1220, yon: 'ust', ad: 'Tarım İdeathonu Sitesi', hatDisi: true, ozet: 'Sıfırdan kuruldu.', durum: 'yayinda' },
          { x: 1390, yon: 'alt', ad: 'Mentör Platformu', ozet: 'Başvuru, atama, görüşme.',       durum: 'yayinda' },
          { x: 1560, yon: 'ust', ad: 'KTP Yönetim Paneli', ozet: 'Site, başvuru ve formlar panelden.',     durum: 'yayinda' },
          { x: 1730, yon: 'alt', ad: 'Yeni Kurumsal Web Sitesi', ozet: 'Yayında.', durum: 'yayinda' }
        ] },
      { kod: 'E', ad: 'Ortak Katman', y: 860, yeni: true,
        d25: [],
        d26: [
          { x: 1220, yon: 'alt', ad: 'Kapsül Portal', ozet: '10 projeden 23 projeye; kendi sunucumuzda.', durum: 'yayinda' },
          { x: 1560, yon: 'alt', ad: 'Kapsül Kimlik', ozet: 'Tek hesap, tek yetki.',           durum: 'yayinda' }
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
      var sinif = 'h-durak ' + (yeni ? 'd26 ' + d.durum : 'd25 ' + (d.kayit ? 'kayitli' : '')) + (d.buyuk ? ' buyuk' : '') +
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

    /* Fon olarak kullanılan harita (1, 24, 28. sahneler) adım taşımaz:
       hepsi ilk adımda görünür, sahneye boş adım eklenmez. */
    if (!etiketli) {
      Array.prototype.forEach.call(cizim.querySelectorAll('[data-from]'), function (el) { el.setAttribute('data-from', '0'); });
    }

    kap.appendChild(cizim);
    if (etiketli) kap.appendChild(etiketler);
  }

  /* ------------------------------------------------------------------------
     DİKEY HARİTA — 2. sahne. <div data-harita="dikey"></div>
     En üstte Kapsül Servisleri. Altında iki grup: Kapsül Portal'ın içindeki
     projeler (A–D hatları) ve Portal'ın dışında, kendi sunucusunda çalışanlar.
     Her hatta önce 2026 başındakiler (lacivert), kesikli çizginin altında
     2026'da eklenenler (amber) yer alır.

     İÇERİĞİ DEĞİŞTİRMEK İÇİN yalnızca aşağıdaki DIKEY listesini düzenleyin.
     Sahnedeki sayılar bu listeden sayılır (elle yazılmaz):
       basi    = Portal hatlarındaki "basi" durakları            (2026 başında Portal'daki proje)
       eklenen = Portal hatlarındaki "eklenen" durakları         (2026'da Portal'a eklenen)
       bugun   = basi (yok olanlar hariç) + eklenen              (bugün Portal'daki proje)
       disarida= Portal dışı gruptaki "eklenen" durakları        (kendi sunucusundaki servis)
     Durak alanları:
       not   : 3. adımda adın altında beliren kısa açıklama (eklenenlerde hep görünür)
       rutin : uygulama değil rutin sorumluluk (kare)
       yok   : 2026 başında vardı, bugün ayrı bir proje olarak yok (3. adımda soluklaşır)
       halka : false ise 3. adımda "sürüyor / geliştirildi" halkası çizilmez
       buyuk : durak ve adı büyük çizilir
     ------------------------------------------------------------------------ */
  var DIKEY = [
    { kod: 'A', ad: 'Takımlar', portal: true,
      basi: [
        { ad: 'TYS Malzeme', not: '→ Kapsül Terminal' },
        { ad: 'MT Doküman Gönderim' },
        { ad: 'Takım Randevu Mail', yok: true, not: 'bugün Portal’da yok' },
        { ad: 'Takım Değerlendirme ve Mail', yok: true, not: 'bugün Portal’da yok' }
      ],
      eklenen: [ { ad: 'Takım Kontrol' } ] },
    { kod: 'B', ad: 'Malzeme · Satın Alma', portal: true,
      basi: [ { ad: 'Satın Alma ve Talep', not: '→ Satın Alma ve Organizasyon' } ],
      eklenen: [ { ad: 'Bütçe Yönetimi' }, { ad: 'Stok' }, { ad: 'Engineer Hub' }, { ad: 'NextLevel' } ] },
    { kod: 'C', ad: 'Personel', portal: true,
      basi: [
        { ad: 'Personel Bilgi Sistemi', not: '→ Personel Yönetim' },
        { ad: 'Kısmi Zamanlı Mesai Planlama' },
        { ad: 'Tam Zamanlı Fazla Mesai Talep' },
        { ad: 'Araç Takip' }
      ],
      eklenen: [ { ad: 'Kapsül Mesai Takip' }, { ad: 'Geçiş Takip' }, { ad: 'İSG Risk Analizi' },
                 { ad: 'Mülakat Otomasyon' }, { ad: 'Personel Kayıt' }, { ad: 'Faaliyet Raporu' } ] },
    { kod: 'D', ad: 'Web · Topluluk', portal: true,
      basi: [ { ad: 'Topluluk Etkinlik Talep', not: '→ Eklem Topluluk Destek' } ],
      eklenen: [ { ad: 'Web Sitesi Admin Paneli', not: '↗ KTP Yönetim Paneli’ne açılır' }, { ad: 'Teknik Gezi' },
                 { ad: 'Mentör Havuzu' }, { ad: 'Dinamik Mail Gönderim' } ] },
    { kod: 'E', ad: 'Kendi sunucusunda', portal: false,
      basi: [
        { ad: 'Takım Yönetim Sistemi', rutin: true, not: '↻ Terminal olarak yeniden yazıldı' },
        { ad: 'TYS Mobil Uygulama', rutin: true },
        { ad: 'QR ve Turnike Geçişleri', rutin: true },
        { ad: 'Mesai Giriş–Çıkış (Kiosk)', rutin: true, halka: false },
        { ad: 'Kurumsal Web Sitesi', rutin: true, not: '↻ yeniden kuruldu' },
        { ad: 'Su Hackathonu Sitesi' }
      ],
      eklenen: [ { ad: 'Terminal Yönetim Sistemi', buyuk: true, kimlik: 'terminal' }, { ad: 'Yeni Kurumsal Web Sitesi' },
                 { ad: 'KTP Yönetim Paneli' }, { ad: 'Kapsül Kimlik' } ] }
  ];
  (function () {
    var S = { basi: 0, eklenen: 0, bugun: 0, disarida: 0 };
    DIKEY.forEach(function (h) {
      if (h.portal) {
        S.basi += h.basi.length; S.eklenen += h.eklenen.length;
        S.bugun += h.eklenen.length + h.basi.filter(function (d) { return !d.yok; }).length;
      } else S.disarida += h.eklenen.length;
    });
    HARITA.dikey = DIKEY; HARITA.sayi = S;
    Array.prototype.forEach.call(document.querySelectorAll('[data-sayi]'), function (el) {
      if (S[el.dataset.sayi] !== undefined) el.textContent = S[el.dataset.sayi];
    });
  })();

  function cizDikey(kap) {
    var cizim = svg('svg', { viewBox: '0 0 1920 1080', 'class': 'h-cizim', 'aria-hidden': 'true' });
    var etiketler = html('div', 'h-etiketler dikey');
    var X = [200, 505, 810, 1115, 1500];
    var UST = 232, KALIN = 36, ALT = 296, ALTK = 32;       /* Kapsül Servisleri ve alt grup çubukları */
    var Y25 = 392, AYRIM = 664, Y26 = 698, ARA = 48;
    var PSOL = 150, PSAG = 1390, DSOL = 1450, DSAG = 1824;
    var sira = 0;
    function yol(d, sinif, from, gecikme) {
      var p = svg('path', { d: d, pathLength: 1, 'class': 'h-hat ' + sinif, 'data-from': from });
      p.style.setProperty('--d', gecikme + 's'); cizim.appendChild(p);
    }
    function yazi(sinif, metin, x, y) {
      var e = html('div', sinif, metin); e.style.left = x + 'px'; e.style.top = y + 'px'; e.dataset.from = 0; etiketler.appendChild(e);
    }
    /* Üst çubuktan gruplara inen bağlantılar */
    yol('M' + ((PSOL + PSAG) / 2) + ' ' + (UST + KALIN - 4) + ' V' + (ALT + 4), 'h25', 0, 0.05);
    yol('M' + ((DSOL + DSAG) / 2) + ' ' + (UST + KALIN - 4) + ' V' + (ALT + 4), 'h25', 0, 0.05);
    /* Hatlar */
    DIKEY.forEach(function (h, hi) {
      var x = X[hi], orta = Y25 + (h.basi.length - 1) * ARA, alt = Y26 + (h.eklenen.length - 1) * ARA;
      yol('M' + x + ' ' + (ALT + ALTK - 4) + ' V' + orta, 'h25', 0, hi * 0.08);
      yol('M' + x + ' ' + orta + ' V' + alt, 'h26', 1, hi * 0.1);
    });
    /* Çubuklar */
    cizim.appendChild(svg('rect', { x: PSOL, y: UST, width: DSAG - PSOL, height: KALIN, rx: KALIN / 2, 'class': 'h-kapsul', 'data-from': 0 }));
    cizim.appendChild(svg('rect', { x: PSOL, y: ALT, width: PSAG - PSOL, height: ALTK, rx: ALTK / 2, 'class': 'h-kapsul alt', 'data-from': 0 }));
    cizim.appendChild(svg('rect', { x: DSOL + 1.5, y: ALT + 1.5, width: DSAG - DSOL - 3, height: ALTK - 3, rx: ALTK / 2, 'class': 'h-kapsul dis', 'data-from': 0 }));
    yazi('h-kapsul-ad yatay', HARITA.kapsul.ad, (PSOL + DSAG) / 2, UST + KALIN / 2);
    yazi('h-kapsul-ad yatay alt', 'Kapsül Portal', (PSOL + PSAG) / 2, ALT + ALTK / 2);
    yazi('h-kapsul-ad yatay dis', 'Portal dışında', (DSOL + DSAG) / 2, ALT + ALTK / 2);

    function durak(x, d, y, yeni, i) {
      var from = yeni ? 1 : 0, gecikme = yeni ? 0.35 + i * 0.12 : 0.25 + i * 0.07, r = d.buyuk ? 13 : 9;
      var surer = !yeni && !d.yok && d.halka !== false;
      var sinif = 'h-durak ' + (yeni ? 'd26 yayinda' : 'd25' + (surer ? ' kayitli' : '')) + (d.buyuk ? ' buyuk' : '') + (d.rutin ? ' rutin' : '') + (d.yok ? ' yok' : '');
      if (surer) {
        var halka = svg('circle', { cx: x, cy: y, r: 16, 'class': 'h-halka', 'data-from': 2 });
        halka.style.setProperty('--d', (0.1 + (sira % 14) * 0.06) + 's'); cizim.appendChild(halka);
      }
      var c = d.rutin
        ? svg('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 3, 'class': sinif, 'data-from': from })
        : svg('circle', { cx: x, cy: y, r: r, 'class': sinif, 'data-from': from });
      c.style.setProperty('--d', gecikme + 's'); cizim.appendChild(c); sira++;
      var e = html('div', 'h-etiket dikey' + (yeni ? ' e26' : ' e25') + (d.buyuk ? ' buyuk' : '') + (d.yok ? ' yok' : ''));
      e.style.left = x + 'px'; e.style.top = y + 'px'; e.dataset.from = from;
      e.style.setProperty('--d', (gecikme + 0.1) + 's');
      var ic = html('div', 'ic'); ic.appendChild(html('span', 'ad', d.ad));
      if (d.not) { var n = html('span', 'not', d.not); if (!yeni) { n.dataset.from = 2; n.classList.add('sonradan'); } ic.appendChild(n); }
      e.appendChild(ic); if (d.kimlik) e.id = 'durak-' + d.kimlik;
      etiketler.appendChild(e);
    }
    DIKEY.forEach(function (h, hi) {
      h.basi.forEach(function (d, i) { durak(X[hi], d, Y25 + i * ARA, false, i); });
      h.eklenen.forEach(function (d, i) { durak(X[hi], d, Y26 + i * ARA, true, i); });
      var ad = html('div', 'h-hat-ad dikey');
      ad.innerHTML = (h.portal ? '<b>' + h.kod + '</b>' : '') + h.ad;
      ad.style.left = (X[hi] + 20) + 'px'; ad.style.top = (ALT + ALTK + 12) + 'px'; ad.dataset.from = 0;
      etiketler.appendChild(ad);
    });
    /* 2026 | 2027 ayrımı */
    cizim.appendChild(svg('path', { d: 'M96 ' + AYRIM + ' H1824', 'class': 'h-ayrim-cizgi', 'data-from': 1 }));
    [['2026', Y25, 0, ''], ['2027', Y26, 1, ' y26']].forEach(function (t) {
      var y = html('span', 'h-yil dikey' + t[3], t[0]); y.style.top = (t[1] - 10) + 'px'; y.dataset.from = t[2]; etiketler.appendChild(y);
    });
    kap.appendChild(cizim); kap.appendChild(etiketler);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-harita]'), function (kap) {
    (kap.dataset.harita === 'dikey' ? cizDikey : ciz)(kap);
  });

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
    h.d25.forEach(function (d) { if (d.hatDisi) return; liste.push({ ad: d.ad, ozet: d.ozet, y25: true, rutin: d.rutin, kayit: d.kayit }); });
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
      var tur = d.merkez ? 'merkez' : d.y25 ? (d.rutin ? 'mevcut · rutin' : 'mevcut') :
        'yeni';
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
