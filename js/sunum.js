/* ==========================================================================
   SUNUM MOTORU — gezinme, ölçekleme, adımlar, genel bakış, yazdırma
   Bağımlılık yok. Çift tıkla açılan index.html içinde (file://) çalışır.

   Sahne  : <section class="sahne" data-baslik="..." data-tema="acik|koyu">
   Adım   : sahne içinde data-from="n" (ve isteğe bağlı data-until="m")
   Adres  : index.html#3 (3. sahne) · index.html#3.2 (3. sahnenin 2. adımı)
   Modlar : ?sabit  → animasyonsuz    ·    ?yazdir → her adım ayrı sayfa (PDF) · ?yazdir=son → her sahnenin son hali
   ========================================================================== */
(function () {
  'use strict';

  var G = 1920, Y = 1080;
  var kok = document.documentElement;
  var tuval = document.getElementById('tuval');
  var sahneler = Array.prototype.slice.call(tuval.querySelectorAll('.sahne'));
  var sorgu = new URLSearchParams(location.search);
  var YAZDIR = sorgu.has('yazdir');
  var SABIT = YAZDIR || sorgu.has('sabit');

  kok.classList.add('js');
  if (SABIT) kok.classList.add('sabit');

  /* --- Adımlar ----------------------------------------------------------- */
  function adimSayisi(sahne) {
    if (sahne.dataset.adimlar) return parseInt(sahne.dataset.adimlar, 10);
    var enCok = 0;
    sahne.querySelectorAll('[data-from]').forEach(function (el) {
      enCok = Math.max(enCok, parseInt(el.dataset.from, 10) || 0);
    });
    return enCok;
  }

  /* k = -1 → her şey kapalı (sahne dinlenmede) */
  function adimUygula(sahne, k) {
    sahne.dataset.adim = k;
    for (var i = 1; i <= 9; i++) sahne.classList.toggle('a' + i, k >= i);
    sahne.classList.toggle('a0', k >= 0);
    sahne.querySelectorAll('[data-from]').forEach(function (el) {
      var bas = parseInt(el.dataset.from, 10) || 0;
      var son = el.dataset.until === undefined ? Infinity : parseInt(el.dataset.until, 10);
      var acik = k >= bas && k <= son;
      if (acik && !el.classList.contains('on')) say(el);
      el.classList.toggle('on', acik);
    });
    odakUygula(sahne, k);
  }

  /* --- Ekran görüntüsü kamerası ------------------------------------------------
     <figure class="pencere" data-odak='{"1":[x,y,g,y],"2":"tam"}'>
       <div class="p-govde"><div class="p-kamera"><img ...> <i class="isaret" data-kutu="x,y,g,y"></i></div></div>
     Ölçüler ekran görüntüsünün kendi koordinatlarıdır (varsayılan 1600×1000).
     Adım değişince kamera o bölgeyi pencereye sığdıracak kadar yaklaşır.       */
  function kaynakOlcu(el) {
    var m = /^(\d+)x(\d+)$/.exec(el.dataset.kaynak || '');
    return m ? [parseInt(m[1], 10), parseInt(m[2], 10)] : [1600, 1000];
  }
  function hazirla(kok2) {
    kok2.querySelectorAll('[data-kutu]').forEach(function (el) {
      var kap = el.closest('[data-kaynak]') || el.closest('.pencere') || el.parentNode;
      var o = kaynakOlcu(kap), v = el.dataset.kutu.split(',').map(parseFloat);
      el.style.left = (v[0] / o[0] * 100) + '%'; el.style.top = (v[1] / o[1] * 100) + '%';
      el.style.width = (v[2] / o[0] * 100) + '%'; el.style.height = (v[3] / o[1] * 100) + '%';
    });
  }
  function odakUygula(sahne, k) {
    sahne.querySelectorAll('[data-odak]').forEach(function (p) {
      var kamlar = p.querySelectorAll('.p-kamera'); if (!kamlar.length) return;   /* önce/sonra: iki katman birlikte */
      var kam = { style: {} };
      Object.defineProperty(kam.style, 'transform', { set: function (v) { kamlar.forEach(function (k) { k.style.transform = v; }); } });
      var harita; try { harita = JSON.parse(p.dataset.odak); } catch (e) { return; }
      var secim = null;
      for (var a = 0; a <= k; a++) if (harita[a] !== undefined) secim = harita[a];
      if (!secim || secim === 'tam') { kam.style.transform = ''; p.classList.remove('yakin'); return; }
      var o = kaynakOlcu(p);
      var fx = secim[0] / o[0], fy = secim[1] / o[1], fg = secim[2] / o[0], fy2 = secim[3] / o[1];
      var olcek = Math.min(1 / fg, 1 / fy2, 4);
      var tx = 0.5 - (fx + fg / 2) * olcek, ty = 0.5 - (fy + fy2 / 2) * olcek;
      tx = Math.min(0, Math.max(1 - olcek, tx)); ty = Math.min(0, Math.max(1 - olcek, ty));
      kam.style.transform = 'translate(' + (tx * 100).toFixed(3) + '%,' + (ty * 100).toFixed(3) + '%) scale(' + olcek.toFixed(4) + ')';
      p.classList.add('yakin');
    });
  }

  /* Sayı sayacı: <span data-say="5858">5.858</span> */
  function bicim(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function say(kap) {
    var hedefler = kap.matches('[data-say]') ? [kap] : kap.querySelectorAll('[data-say]');
    Array.prototype.forEach.call(hedefler, function (el) {
      var hedef = parseFloat(el.dataset.say);
      if (SABIT || !window.requestAnimationFrame) { el.textContent = bicim(hedef); return; }
      var sure = 1100, gecikme = parseFloat(el.dataset.gecikme || 0) * 1000, t0 = null;
      el.textContent = '0';
      function kare(t) {
        if (t0 === null) t0 = t + gecikme;
        var p = Math.min(1, Math.max(0, (t - t0) / sure));
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = bicim(hedef * e);
        if (p < 1) requestAnimationFrame(kare);
      }
      requestAnimationFrame(kare);
    });
  }

  /* --- Yazdırma modu: her sahnenin her adımı ayrı sayfa -------------------- */
  if (YAZDIR) {
    kok.classList.add('yazdir');
    sahneler.forEach(function (s) {
      var n = adimSayisi(s);
      for (var k = (sorgu.get('yazdir') === 'son' ? n : 0); k <= n; k++) {
        var sayfa = document.createElement('div');
        sayfa.className = 'sayfa';
        var kopya = s.cloneNode(true);
        /* kimlik korunur: sahneye özel stiller (#acilis, #web …) yazdırmada da geçerli olsun */
        kopya.classList.add('aktif');
        sayfa.appendChild(kopya);
        document.body.appendChild(sayfa);
        hazirla(kopya);
        adimUygula(kopya, k);
      }
    });
    return;
  }

  /* --- Ölçekleme ---------------------------------------------------------- */
  function sigdir() {
    var o = Math.min(window.innerWidth / G, window.innerHeight / Y);
    kok.style.setProperty('--olcek', o.toFixed(5));
  }
  window.addEventListener('resize', sigdir);
  sigdir();
  hazirla(tuval);

  /* --- Durum ve geçiş ----------------------------------------------------- */
  var simdi = { i: -1, k: 0 };
  var temizlik = null;
  var toplamAdim = sahneler.reduce(function (t, s) { return t + adimSayisi(s) + 1; }, 0);

  function git(i, k, yon) {
    i = Math.max(0, Math.min(sahneler.length - 1, i));
    var hedef = sahneler[i];
    var n = adimSayisi(hedef);
    k = Math.max(0, Math.min(n, k));
    if (i === simdi.i && k === simdi.k) return;

    if (i !== simdi.i) {
      if (temizlik) temizlik();
      var eski = simdi.i >= 0 ? sahneler[simdi.i] : null;
      var yonAdi = yon < 0 ? 'geri' : 'ileri';
      /* data-yaklas="x,y": bu sahneden ileri çıkarken o noktaya yaklaşılır (ve geri dönerken uzaklaşılır) */
      var komsu = eski && Math.abs(i - simdi.i) === 1;
      var yk = komsu ? (yon < 0 ? hedef : eski) : null;
      var yaklas = yk && yk.dataset.yaklas ? yk.dataset.yaklas.split(',') : null;
      if (yaklas) yk.style.transformOrigin = yaklas[0].trim() + 'px ' + yaklas[1].trim() + 'px';
      if (eski) {
        eski.classList.remove('aktif', 'giris', 'ileri', 'geri');
        if (!SABIT) { eski.classList.add('cikis', yonAdi); if (yaklas) eski.classList.add('yaklas'); }
      }
      adimUygula(hedef, -1);
      hedef.classList.remove('cikis', 'ileri', 'geri', 'yaklas');
      hedef.classList.add('aktif');
      if (eski && !SABIT) { hedef.classList.add('giris', yonAdi); if (yaklas) hedef.classList.add('yaklas'); }
      document.body.dataset.tema = hedef.dataset.tema || 'acik';
      document.body.classList.toggle('kapak', i === 0);

      var zamanlayici = setTimeout(function () { temizlik && temizlik(); }, 1200);
      temizlik = function () {
        clearTimeout(zamanlayici); temizlik = null;
        if (eski) { eski.classList.remove('cikis', 'ileri', 'geri', 'yaklas'); adimUygula(eski, -1); }
        hedef.classList.remove('giris', 'ileri', 'geri', 'yaklas');
      };
      /* bir kare bekle: öğeler "kapalı" halden "açık" hale geçsin */
      void hedef.offsetWidth;
      if (SABIT) adimUygula(hedef, k);
      else requestAnimationFrame(function () { requestAnimationFrame(function () { adimUygula(hedef, k); }); });
    } else {
      adimUygula(hedef, k);
    }
    simdi = { i: i, k: k };
    if (saatBas === null && i > 0) saatBas = Date.now();
    cerceveGuncelle();
    try { history.replaceState(null, '', '#' + (i + 1) + (k ? '.' + k : '')); } catch (e) {}
  }

  function ileri() {
    var n = adimSayisi(sahneler[simdi.i]);
    if (simdi.k < n) git(simdi.i, simdi.k + 1, 1);
    else if (simdi.i < sahneler.length - 1) git(simdi.i + 1, 0, 1);
  }
  function geri() {
    if (simdi.k > 0) git(simdi.i, simdi.k - 1, -1);
    else if (simdi.i > 0) git(simdi.i - 1, adimSayisi(sahneler[simdi.i - 1]), -1);
  }

  /* --- Çerçeve (alt bilgi) -------------------------------------------------- */
  var cerceve = document.getElementById('cerceve');
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function cerceveGuncelle() {
    if (!cerceve) return;
    var s = sahneler[simdi.i];
    cerceve.querySelector('.yer').textContent = s.dataset.bolum || '';
    cerceve.querySelector('.konum').innerHTML = '<b>' + iki(simdi.i + 1) + '</b> / ' + iki(sahneler.length);
    var gecen = 0;
    for (var j = 0; j < simdi.i; j++) gecen += adimSayisi(sahneler[j]) + 1;
    gecen += simdi.k + 1;
    cerceve.style.setProperty('--ilerleme', (gecen / toplamAdim).toFixed(4));
    saatGuncelle();
  }

  /* --- Süre planı ve sayaç ---------------------------------------------------
     Her sahnenin data-sure değeri (saniye) o sahneye ayrılan süredir.
     T: sayacı göster/gizle · Shift+T: sıfırla. Sayaç ilk sahneden çıkınca başlar.
     "plan" o sahneye hangi dakikada gelinmesi gerektiğini gösterir; bir dakikadan
     fazla geride kalınırsa sayaç amber olur.                                    */
  var planBas = [], planToplam = 0;
  sahneler.forEach(function (s) { planBas.push(planToplam); planToplam += parseInt(s.dataset.sure || 0, 10); });
  function dk(sn) { sn = Math.max(0, Math.round(sn)); return Math.floor(sn / 60) + ':' + iki(sn % 60); }
  var saatBas = null, saatEl = cerceve && cerceve.querySelector('.saat');
  function saatGuncelle() {
    if (!saatEl || simdi.i < 0) return;
    var gecen = saatBas === null ? 0 : (Date.now() - saatBas) / 1000;
    var plan = planBas[simdi.i] || 0;
    saatEl.textContent = dk(gecen) + ' · plan ' + dk(plan);
    saatEl.classList.toggle('geride', gecen - plan > 60);
  }
  setInterval(saatGuncelle, 1000);

  /* --- Genel bakış ---------------------------------------------------------- */
  var genel = document.getElementById('genel');
  function genelKur() {
    var liste = genel.querySelector('ol');
    liste.innerHTML = '';
    sahneler.forEach(function (s, i) {
      var li = document.createElement('li'), b = document.createElement('button');
      var n = adimSayisi(s);
      b.innerHTML = '<span class="no">' + iki(i + 1) + '</span><span>' + (s.dataset.baslik || '') +
        (s.hasAttribute('data-atlanabilir') ? ' <em class="atla">zaman yoksa atlanır</em>' : '') +
        '</span><span class="adim">' + dk(planBas[i]) + (n ? ' · ' + (n + 1) + ' ADIM' : '') + '</span>';
      if (i === simdi.i) b.className = 'simdi';
      b.addEventListener('click', function () { genelAc(false); git(i, 0, i < simdi.i ? -1 : 1); });
      li.appendChild(b); liste.appendChild(li);
    });
  }
  function genelAc(ac) {
    if (ac === undefined) ac = !document.body.classList.contains('genel');
    if (ac) { genelKur(); genel.querySelector('h2').textContent = 'Sahneler · plan ' + dk(planToplam); }
    document.body.classList.toggle('genel', ac);
  }

  /* --- Tam ekran -------------------------------------------------------------- */
  function tamEkran() {
    var d = document, e = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else (e.requestFullscreen || e.webkitRequestFullscreen).call(e);
  }

  /* --- Klavye ----------------------------------------------------------------
     İleri : → ↓ Boşluk PageDown Enter N      (sunum kumandaları PageDown/PageUp gönderir)
     Geri  : ← ↑ PageUp Backspace Shift+Boşluk P
     Home/End : ilk / son sahne      F : tam ekran      O veya Esc : genel bakış
     B veya . : ekranı karart        rakam + Enter : o sahneye git
     T : süre sayacı (Shift+T sıfırlar)                                          */
  var tampon = '', tamponZ = null, bildirim = document.getElementById('bildirim');
  function tamponGoster() {
    bildirim.textContent = tampon ? 'Sahne ' + tampon + '  ↵' : '';
    bildirim.classList.toggle('on', !!tampon);
    clearTimeout(tamponZ);
    if (tampon) tamponZ = setTimeout(function () { tampon = ''; tamponGoster(); }, 2500);
  }
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.key;
    if (document.body.classList.contains('genel')) {
      if (t === 'Escape' || t === 'o' || t === 'O') { genelAc(false); e.preventDefault(); }
      return;
    }
    if (document.body.classList.contains('karart')) { document.body.classList.remove('karart'); e.preventDefault(); return; }
    if (/^[0-9]$/.test(t)) { tampon = (tampon + t).slice(-3); tamponGoster(); return; }
    if (t === 'Enter' && tampon) {
      var hedef = parseInt(tampon, 10) - 1; tampon = ''; tamponGoster();
      git(hedef, 0, hedef < simdi.i ? -1 : 1); e.preventDefault(); return;
    }
    switch (t) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case 'Enter': case 'n': case 'N':
        ileri(); break;
      case ' ': case 'Spacebar':
        if (e.shiftKey) geri(); else ileri(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': case 'p': case 'P':
        geri(); break;
      case 'Home': git(0, 0, -1); break;
      case 'End': git(sahneler.length - 1, 0, 1); break;
      case 'f': case 'F': tamEkran(); break;
      case 'o': case 'O': case 'Escape': genelAc(); break;
      case 'b': case 'B': case '.': document.body.classList.add('karart'); break;
      case 't': case 'T':
        if (e.shiftKey) { saatBas = simdi.i > 0 ? Date.now() : null; saatGuncelle(); }
        else document.body.classList.toggle('saat-acik');
        break;
      default: return;
    }
    e.preventDefault();
  });

  /* --- Fare / dokunma ----------------------------------------------------------- */
  var fareZ = null;
  document.addEventListener('mousemove', function () {
    document.body.classList.add('fare');
    clearTimeout(fareZ);
    fareZ = setTimeout(function () { document.body.classList.remove('fare'); }, 2200);
  });
  var dugmeler = document.getElementById('dugmeler');
  if (dugmeler) dugmeler.addEventListener('click', function (e) {
    var is = e.target.dataset && e.target.dataset.is;
    if (is === 'geri') geri(); else if (is === 'ileri') ileri();
    else if (is === 'genel') genelAc(); else if (is === 'tam') tamEkran();
    e.target.blur && e.target.blur();
  });
  var dokunX = null;
  document.addEventListener('touchstart', function (e) { dokunX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (dokunX === null) return;
    var fark = e.changedTouches[0].clientX - dokunX; dokunX = null;
    if (Math.abs(fark) > 50) (fark < 0 ? ileri : geri)();
  });

  /* --- Başlangıç: adresteki konuma git -------------------------------------------- */
  function adrestenGit() {
    var m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash || '');
    git(m ? parseInt(m[1], 10) - 1 : 0, m && m[2] ? parseInt(m[2], 10) : 0, 1);
  }
  window.addEventListener('hashchange', adrestenGit);
  adrestenGit();
})();
