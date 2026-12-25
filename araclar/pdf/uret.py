#!/usr/bin/env python3
"""PDF sunumunun sayfalarını (yedek/pdf.html) üretir.

Sunumun kendisinden (index.html) okur; metinler ve sayılar oradan gelir, burada yeniden yazılmaz.
- Grafik sahneler (harita, zaman çizgileri, tablolar): yakala.js ile alınan tam sayfa görüntü.
- Ekran görüntülü sahneler: PDF'e özel düzen; ana ekran solda, her notun ayrıntı kesiti sağda.

Kullanım: python3 uret.py <görüntü klasörü>   (çıktı: yedek/pdf.html)
"""
import re, json, html, os, sys, subprocess
KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
GOR = os.path.abspath(sys.argv[1])
s = open(os.path.join(KOK, 'index.html'), encoding='utf-8').read()
temel = open(os.path.join(KOK, 'css', 'temel.css'), encoding='utf-8').read()
fontlar = temel[temel.index('@font-face'):temel.index(':root')].replace('../fonts/', '../fonts/')
kok = temel[temel.index(':root'):temel.index('}', temel.index(':root')) + 1]
plan = json.load(open(os.path.join(GOR, 'plan.json')))

def sahne(id_):
    m = re.search(r'<section class="sahne[^>]*id="%s"[^>]*>(.*?)</section>' % id_, s, flags=re.S)
    return re.sub(r'<!--.*?-->', '', m.group(1), flags=re.S)
def ic(x): return re.sub(r'\s+', ' ', re.sub(r'<br\s*/?>', ' ', x)).strip()
def duz(x): return html.unescape(re.sub(r'<[^>]+>', '', ic(x)))
def bul(g, kalip):
    m = re.search(kalip, g, flags=re.S); return ic(m.group(1)) if m else ''
def basliklar(g):
    return (bul(g, r'<p class="ust-yazi[^>]*>(.*?)</p>'), bul(g, r'<h2 class="baslik[^>]*>(.*?)</h2>'),
            bul(g, r'<p class="giris[^>]*>(.*?)</p>'), bul(g, r'<p class="e-kaynak">(.*?)</p>'))
def notlar(g):
    return [(ic(b), ic(t)) for b, t in re.findall(r'<li><i class="not-no">\d+</i><b>(.*?)</b>(.*?)</li>', g, flags=re.S)]

def kucuk(src, en=1800):
    """Ekran görüntüsünü PDF için JPEG'e çevirir (macOS sips); çeviremezse aslını kullanır."""
    hedef = os.path.join(GOR, 'varlik', os.path.splitext(os.path.basename(src))[0] + '.jpg')
    if not os.path.exists(hedef):
        os.makedirs(os.path.dirname(hedef), exist_ok=True)
        try:
            subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', str(en), os.path.join(KOK, src), '--out', hedef],
                           check=True, capture_output=True)
        except Exception:
            return '../' + src
    return os.path.relpath(hedef, os.path.join(KOK, 'yedek'))

def kesit(src, kutu, kaynak, sinif=''):
    """Görüntünün (kaynak koordinatında) kutu=[x,y,w,h] bölgesini gösteren çerçeve."""
    kw, kh = kaynak
    if kutu == 'tam': kutu = [0, 0, kw, kh]
    x, y, w, h = kutu
    stil = 'width:%.3f%%;left:%.3f%%;top:%.3f%%' % (kw / w * 100, -x / w * 100, -y / h * 100)
    return '<div class="kesit %s" style="aspect-ratio:%d/%d"><img src="%s" style="%s"></div>' % (sinif, w, h, kucuk(src), stil)

def pencere(src, etiket, rozet, kaynak, kutu='tam'):
    return ('<figure class="pencere"><div class="cubuk"><i></i><i></i><i></i><span>%s</span><em>%s</em></div>%s</figure>'
            % (etiket, rozet, kesit(src, kutu, kaynak)))

def ekran_sahnesi(id_):
    """Sunumdaki 'tur' sahnesini PDF düzenine çevirir."""
    g = sahne(id_); ust, bas, giris, kay = basliklar(g)
    fig = re.search(r'<figure class="pencere[^>]*>(.*?)</figure>', g, flags=re.S).group(0)
    odak = json.loads(re.search(r"data-odak='(.*?)'", fig).group(1))
    km = re.search(r'data-kaynak="(\d+)x(\d+)"', fig); kaynak = (int(km.group(1)), int(km.group(2))) if km else (1600, 1000)
    taban = re.search(r'<img src="([^"]+)"', fig).group(1)
    katlar = [(int(a), int(b) if b else 99, c) for a, b, c in
              re.findall(r'<img class="kat" data-from="(\d+)"(?: data-until="(\d+)")? src="([^"]+)"', fig)]
    def gor(k):
        r = taban
        for a, b, c in katlar:
            if a <= k <= b: r = c
        return r
    def odk(k):
        r = 'tam'
        for a in range(k + 1):
            if str(a) in odak: r = odak[str(a)]
        return r
    etiket = duz(re.sub(r'<b[^>]*data-from="[1-9][^>]*>.*?</b>', '', bul(fig, r'<div class="p-cubuk">.*?<span>(.*?)</span>')))
    rozet = duz(re.sub(r'<b[^>]*data-from="[1-9][^>]*>.*?</b>', '', bul(fig, r'<em>(.*?)</em>')))
    N = notlar(g)
    sag = ''.join('<li>%s<div><i>%d</i><b>%s</b><span>%s</span></div></li>' % (kesit(gor(i + 1), odk(i + 1), kaynak, 'kucuk'), i + 1, b, t)
                  for i, (b, t) in enumerate(N))
    return ('<header><p class="ust">%s</p><h2>%s</h2>%s</header><div class="sol">%s<p class="kaynak">%s</p></div><ol class="sag n%d">%s</ol>'
            % (ust, bas, '<p class="giris">%s</p>' % giris if giris else '', pencere(gor(0), etiket, rozet, kaynak), kay, len(N), sag))

def portal_sayfasi():
    g = sahne('portal-ekran'); ust, bas, _, _ = basliklar(g)
    once = re.search(r'<div class="os-etiket once[^>]*>(.*?)<ul>(.*?)</ul>', g, flags=re.S)
    sonra = re.search(r'<div class="os-etiket sonra[^>]*>(.*?)<ul>(.*?)</ul>', g, flags=re.S)
    def kol(m, src, sinif):
        return ('<div class="os %s"><p class="os-ad">%s</p>%s<ul>%s</ul></div>'
                % (sinif, ic(m.group(1)).replace('<br>', ' · '), pencere(src, 'Kapsül Portal', 'ofis hesabı', (1920, 1080)), m.group(2)))
    dip = ' · '.join(duz(x) for x in re.findall(r'<p class="rv" data-from="[23]"[^>]*>(.*?)</p>', g))
    return ('<header><p class="ust">%s</p><h2>%s</h2></header><div class="iki">%s%s</div><p class="kaynak alt">Yeni Portal’da: %s</p>'
            % (ust, bas, kol(once, 'assets/screenshots/portal-eski-ana-sayfa.png', 'once'),
               kol(sonra, 'assets/screenshots/portal-yeni-ana-sayfa.png', 'sonra'), dip))

def ik_araclar():
    g = sahne('ik-araclar'); ust, bas, _, kay = basliklar(g)
    N = [(ic(b), ic(t)) for b, t in re.findall(r'<p class="rv" data-from="[123]"[^>]*><b>(.*?)</b>(.*?)</p>', g, flags=re.S)]
    K = [('assets/screenshots/mesai-planlama-haftalik-plan.png', [330, 14, 1240, 775], 'Kısmi Zamanlı Mesai Planlama ve Giriş Portalı'),
         ('assets/screenshots/mesai-planlama-sure-kilidi.png', [330, 14, 1240, 775], 'Kısmi Zamanlı Mesai Planlama ve Giriş Portalı'),
         ('assets/screenshots/mulakat-on-gorusme.png', [400, 120, 800, 500], 'İK Mülakat Paneli')]
    uc = ''.join('<div>%s<p><i>%d</i><b>%s</b><span>%s</span></p></div>' % (pencere(src, et, 'örnek veri', (1600, 1000), kutu), i + 1, N[i][0], N[i][1])
                 for i, (src, kutu, et) in enumerate(K))
    return '<header><p class="ust">%s</p><h2>%s</h2></header><div class="uc">%s</div><p class="kaynak alt">%s</p>' % (ust, bas, uc, kay)

def web_sayfasi():
    g = sahne('web'); ust, bas, _, kay = basliklar(g); N = notlar(g)
    prog = re.findall(r'<figure class="pencere kucuk w-p[^>]*>.*?<span>(.*?)</span>.*?<img src="([^"]+)"', g, flags=re.S)
    minik = ''.join('<figure class="mini"><div class="cubuk"><i></i><i></i><i></i><span>%s</span></div>%s</figure>' % (a, kesit(b, 'tam', (1600, 1000)))
                    for a, b in prog)
    nt = ''.join('<li><div><i>%d</i><b>%s</b><span>%s</span></div></li>' % (i + 1, b, t) for i, (b, t) in enumerate(N))
    return ('<header><p class="ust">%s</p><h2>%s</h2></header><div class="sol web">%s<ol class="sag yatay">%s</ol></div><div class="izgara">%s</div><p class="kaynak alt">%s</p>'
            % (ust, bas, pencere('assets/screenshots/web-ana-sayfa.png', 'Kapsül Teknoloji Platformu · kurumsal site', '', (1600, 1000)), nt, minik, kay))

OZEL = {'portal-ekran': portal_sayfasi, 'ik-araclar': ik_araclar, 'web': web_sayfasi}
EKRAN = ['kimlik', 'terminal-ekran', 'faaliyet', 'satinalma', 'dort', 'panel', 'mentor']
sayfalar = []
for i, P in enumerate(plan):
    id_ = P['id']; koyu = P.get('tema') == 'koyu'
    if id_ in OZEL: govde, sinif = OZEL[id_](), 'duzen ' + id_
    elif id_ in EKRAN: govde, sinif = ekran_sahnesi(id_), 'duzen ekran ' + id_
    else: govde, sinif = '<img class="tam" src="%s/%s.jpg">' % (os.path.relpath(GOR, os.path.join(KOK, 'yedek')), id_), 'goruntu' + (' koyu' if koyu else '')
    bolum = duz(re.search(r'id="%s"[^>]*data-bolum="([^"]*)"' % id_, s, flags=re.S).group(1))
    alt = '' if id_ in ('acilis', 'kapanis') else ('<footer><span>Dokümantasyon ve İK Ofisi · 2026 Yıl Sonu Değerlendirmesi</span><span>%s</span><span>%d / %d</span></footer>' % (bolum, i + 1, len(plan)))
    sayfalar.append('<section class="sayfa %s">%s%s</section>' % (sinif, govde, alt))

CSS = fontlar + kok + r'''
@page { size: 1920px 1080px; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #fff; }
body { font-family: var(--f-yazi); color: var(--murekkep); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
ul, ol { list-style: none; margin: 0; padding: 0; } p, h2, figure { margin: 0; }
.sayfa { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--kagit); page-break-after: always; break-after: page; }
.sayfa img.tam { position: absolute; inset: 0; width: 1920px; height: 1080px; }
footer { position: absolute; left: 96px; right: 96px; bottom: 30px; display: grid; grid-template-columns: 1fr auto 1fr; font-family: var(--f-mono); font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: var(--soluk); }
footer span:last-child { text-align: right; color: var(--murekkep); }
.sayfa.koyu footer { color: rgba(255,255,255,.55); } .sayfa.koyu footer span:last-child { color: #fff; }
header { position: absolute; left: 96px; right: 96px; top: 76px; }
.ust { font-family: var(--f-mono); font-weight: 500; font-size: 19px; letter-spacing: .2em; text-transform: uppercase; color: var(--lacivert); }
h2 { margin-top: 16px; font-weight: 800; font-stretch: 68%; font-size: 72px; line-height: .98; letter-spacing: -.012em; white-space: nowrap; }
.giris { margin-top: 14px; font-size: 25px; line-height: 1.3; color: var(--arduvaz); } .giris b { color: var(--murekkep); font-weight: 700; }
.kaynak { margin-top: 16px; font-family: var(--f-mono); font-size: 12.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--soluk); }
.kaynak.alt { position: absolute; left: 96px; right: 96px; bottom: 78px; margin: 0; }
.pencere { border-radius: 10px; overflow: hidden; background: #1B2550; box-shadow: 0 18px 40px -18px rgba(15,27,61,.45), 0 0 0 1px rgba(15,27,61,.12); }
.cubuk { height: 34px; display: flex; align-items: center; gap: 6px; padding: 0 12px; }
.cubuk i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.26); }
.cubuk span { min-width: 0; margin-left: 10px; padding: 0 10px; height: 20px; line-height: 20px; border-radius: 10px; background: rgba(255,255,255,.1); font-family: var(--f-mono); font-size: 11.5px; color: rgba(255,255,255,.82); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cubuk em { margin-left: auto; font-style: normal; font-family: var(--f-mono); font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.6); white-space: nowrap; }
.kesit { position: relative; overflow: hidden; background: #fff; } .kesit img { position: absolute; display: block; }
.kesit.kucuk { border-radius: 6px; box-shadow: 0 0 0 1px rgba(15,27,61,.16), 0 10px 22px -14px rgba(15,27,61,.5); flex: none; }

/* Ekran sahneleri: ana ekran solda, notlar ve ayrıntı kesitleri sağda */
.ekran .sol { position: absolute; left: 96px; top: 300px; width: 1010px; }
.ekran .sag { position: absolute; left: 1166px; right: 96px; top: 300px; border-top: 2px solid var(--murekkep); }
.sag li { display: flex; gap: 26px; align-items: center; padding: 18px 0; border-bottom: 1px solid rgba(15,27,61,.18); }
.sag li > div { position: relative; padding-left: 46px; }
.sag i, .uc p i { position: absolute; left: 0; top: 0; width: 32px; height: 32px; border-radius: 50%; background: var(--amber); color: var(--murekkep); font-style: normal; font-family: var(--f-mono); font-weight: 500; font-size: 15px; line-height: 32px; text-align: center; }
.sag b, .uc b { display: block; font-weight: 700; font-stretch: 86%; font-size: 26px; line-height: 1.15; margin-bottom: 5px; }
.sag span, .uc span { display: block; font-size: 20px; line-height: 1.3; color: var(--arduvaz); }
.sag .kucuk { width: 300px; } .sag.n4 .kucuk { width: 240px; } .sag.n5 .kucuk { width: 200px; }
.sag.n4 li { padding: 15px 0; } .sag.n5 li { padding: 11px 0; } .sag.n5 b { font-size: 23px; } .sag.n5 span { font-size: 18px; } .sag.n4 span { font-size: 18.5px; }

/* Kapsül Portal: önce / şimdi */
.portal-ekran .iki { position: absolute; left: 96px; right: 96px; top: 250px; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.os-ad { margin-bottom: 14px; font-family: var(--f-mono); font-weight: 500; font-size: 15px; letter-spacing: .18em; text-transform: uppercase; color: var(--soluk); }
.os.sonra .os-ad { color: #B45309; }
.os ul { margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 28px; }
.os li { padding: 9px 0 10px; border-bottom: 1px solid rgba(15,27,61,.18); font-size: 22px; font-weight: 600; font-stretch: 90%; }
.os.once li { color: var(--soluk); font-weight: 500; } .os.sonra ul { border-top: 2px solid #B45309; } .os.once ul { border-top: 2px solid var(--gri); }

/* İK'nın günlük araçları: üç pencere */
.ik-araclar .uc { position: absolute; left: 96px; right: 96px; top: 330px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; }
.uc p { position: relative; margin-top: 24px; padding-left: 46px; }

/* Kurumsal web sitesi */
.web.sol, .sol.web { position: absolute; left: 96px; top: 270px; width: 600px; }
.sag.yatay { margin-top: 26px; border-top: 2px solid var(--murekkep); } .sag.yatay li { padding: 13px 0; } .sag.yatay b { font-size: 23px; } .sag.yatay span { font-size: 18.5px; }
.izgara { position: absolute; left: 770px; right: 96px; top: 270px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 18px; }
.mini { border-radius: 7px; overflow: hidden; background: #1B2550; box-shadow: 0 0 0 1px rgba(15,27,61,.14), 0 12px 24px -16px rgba(15,27,61,.5); }
.mini .cubuk { height: 24px; padding: 0 9px; gap: 4px; } .mini .cubuk i { width: 6px; height: 6px; } .mini .cubuk span { height: 15px; line-height: 15px; font-size: 9.5px; margin-left: 6px; padding: 0 7px; }
'''
out = os.path.join(KOK, 'yedek', 'pdf.html')
open(out, 'w', encoding='utf-8').write('<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><title>2026 Yıl Sonu Değerlendirmesi</title><style>%s</style><body>%s</body></html>' % (CSS, ''.join(sayfalar)))
print(out, len(sayfalar), 'sayfa')
