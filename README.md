# HTML & CSS Eğitim Sitesi

- **Canlı site:** https://yusufislamkacar.github.io/cen303-html-css-egitim-sitesi/
- **GitHub deposu:** https://github.com/Yusufislamkacar/cen303-html-css-egitim-sitesi

## Amaç

BTK Akademi "Web ve Mobil Programlama" eğitimi sırasında hazırladığım HTML ve CSS örneklerini, konu konu gezilebilen, aranabilen ve favorilere eklenebilen bir eğitim sitesine dönüştüren CEN303 final projesi. Yalnızca HTML, CSS ve JavaScript kullanılmıştır (framework/kütüphane yok).

## İçeriklerin kaynağı

Sitedeki 33 dersin kod örnekleri, BTK Akademi "Web ve Mobil Programlama" eğitimini takip ederken kendi yazdığım alıştırma kodlarından hazırlanmıştır. Bu alıştırmaların tamamı ayrı bir GitHub deposunda bulunur:

**BTK Akademi alıştırma kodları:** https://github.com/Yusufislamkacar/WEB-ve-Mobil-Programlama-BTK-Akademi-Odevi

Her dersin hangi alıştırma dosyasına dayandığı, ders sayfasında ("BTK Akademi kaynak dosyası") ve `data/dersler.json` içindeki `kaynak` alanında yazar. Kodlar siteye aktarılırken tek dosyada çalışacak şekilde düzenlendi, Türkçe açıklamalar eklendi ve bazı hatalar düzeltildi (ör. `absolute` konumlandırma örneği). Sitenin alt bilgisinde de bu depoya bağlantı vardır.

## Klasör yapısı

```
html-css-egitim-sitesi/
├── index.html        Ana sayfa
├── dersler.html      Ders listesi (arama, filtre, favoriler)
├── ders.html         Ders detayı (?id= ile seçilir)
├── iletisim.html     İletişim formu
├── css/style.css     Tek harici stil dosyası
├── js/tema.js        Kayıtlı temayı sayfa çizilmeden uygular
├── js/app.js         Menü, tema, ders listesi, ders detayı, favoriler, form
├── data/dersler.json 33 ders (fetch ile okunur)
└── img/              Logo, ders görseli ve ekran görüntüleri (img/ekran-goruntuleri/)
```

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` | Tanıtım bölümü, 5 konu kartı ve sitenin nasıl kullanılacağı. |
| `dersler.html` | Tüm dersler; arama kutusu, kategori filtresi ve "sadece favoriler" seçeneği. |
| `ders.html` | Seçilen dersin açıklaması ve favorilere ekleme düğmesi. Kod örneği düzenlenebilir bir editörde açılır; kullanıcı kodu değiştirdikçe canlı önizleme güncellenir. Sıfırla ve Kopyala düğmeleri vardır, değişiklikler ders başına saklanır. |
| `iletisim.html` | Doğrulamalı iletişim formu (ad, e-posta, konu, mesaj). |

Tüm sayfalarda aynı üst menü (`header` + `nav`), `main` ve `footer` bulunur.

## Gereksinimlerin karşılandığı yerler

Satır numaraları, dosyanın bu README ile aynı commit'teki haline göredir.

### HTML

| Gereksinim | Nerede |
|---|---|
| En az 3 sayfa, ortak menü | `index.html`, `dersler.html`, `ders.html`, `iletisim.html`; menü her sayfada 27. satır (`<nav id="ana-menu">`) |
| Semantik etiketler | `index.html`: `header` 16, `nav` 27, `main` 40, `section` 41, `article` 55, `footer` 93. satır; `iletisim.html`: `aside` 83. satır |
| `meta viewport` | Dört sayfada da 5. satır |
| Doğrulama nitelikli form | `iletisim.html`: `required` + `minlength`/`maxlength` 52 ve 75, `type="email"` 58, zorunlu `select` 64. satır |
| Anlamlı `alt` metni | Dört sayfada da logo, 19. satır; ders görselleri `data/dersler.json` içindeki kodlarda |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek harici CSS dosyası | `css/style.css`; her sayfada 9. satırda bağlanır |
| Flexbox | `css/style.css`: `.header-ic` 140, `.ana-menu` 209, `.filtre` 509. satır |
| Grid | `css/style.css`: `.kart-izgara` 377, `.ders-detay` 635, `.iletisim-izgara` 763. satır |
| En az 2 breakpoint | `css/style.css`: `@media (min-width: 600px)` 848, `@media (min-width: 900px)` 877. satır |
| Mobil açılır menü | CSS: `.ana-menu` 204–220, `.ana-menu.acik` 222. satır; JS: `js/app.js` `menuyuHazirla` 19. satır |
| `:root` değişkenleri | `css/style.css` 4. satır; karanlık tema değerleri `html.karanlik` 30. satır |
| Transition / animation | `transition` örn. 219 (menü) ve 388 (kart); `@keyframes belir` 339 (kullanımı 317), `@keyframes don` 615 (yükleniyor simgesi, kullanımı 604. satır) |
| `:hover` ve `:focus` | `.buton:hover` 292, `.konu-karti:hover` / `:focus-within` 424, `input:focus` 552, `:focus-visible` 96. satır |

### JavaScript – DOM

| Gereksinim | Nerede |
|---|---|
| Harici JS, satır içi `onclick` yok | `js/app.js` (her sayfada 11. satır) ve `js/tema.js` (10. satır); HTML dosyalarında hiç `on...=` niteliği yok |
| `addEventListener`, en az 3 olay türü | `js/app.js`: `click` 29, `keydown` 33, `input` 200, `change` 201, `submit` 213, `load` 237, `blur` 419. satır |
| JSON verisinden `createElement` | `js/app.js`: `dersKartiOlustur` 108–140, kartların listeye eklenmesi 188. satır |
| Arama / filtreleme | `js/app.js`: `aramayaUyarMi` 142, `dersler.filter(...)` 181. satır |
| `classList` | Tema `classList.toggle("karanlik")` 52, menü `classList.toggle("acik")` 24, form hatası `classList.toggle("gecersiz")` 412. satır |

### JavaScript – veri

| Gereksinim | Nerede |
|---|---|
| `fetch` + `async/await` | `js/app.js`: `dersleriGetir` 62–68, çağrıldığı yerler 170 ve 349. satır |
| Yükleniyor ve hata durumu | `js/app.js`: yükleniyor 167 ve 346, hata 172 ve 351. satır; görünümü `css/style.css` 604 (dönen simge) |
| `localStorage` | `js/app.js`: tema 53, favoriler 72 ve 87, kod taslağı 268 ve 277. satır; `js/tema.js` 2. satır |

### JavaScript – form

| Gereksinim | Nerede |
|---|---|
| `preventDefault` ile doğrulama | `js/app.js`: `iletisimFormunuHazirla` 395, `noValidate` 402, `preventDefault` 428. satır |
| Alanın yanında hata mesajı | Mesaj alanları `iletisim.html` 53, 59, 70, 76; mesajı yazan kod `js/app.js` 414. satır |
| Başarı mesajı | `iletisim.html` 80. satır (`#form-sonuc`); `js/app.js` 440. satır |

### Güvenli kodlama

| Gereksinim | Nerede |
|---|---|
| `innerHTML` yerine `textContent` | Tüm metinler `textContent` ile yazılır (örn. `js/app.js` 92, 129, 363, 414); projede `innerHTML` hiç kullanılmadı |
| API anahtarı yok | Harici API kullanılmadı, veri `data/dersler.json` dosyasından gelir |
| Kullanıcı kodunun güvenli önizlemesi | `ders.html` 72. satır: `sandbox="allow-same-origin"` (betik çalıştırma izni yok); kod `js/app.js` 265. satırda `srcdoc` ile verilir |

### Kod yönetimi ve yayın

| Gereksinim | Nerede |
|---|---|
| GitHub deposu ve anlamlı commit'ler | https://github.com/Yusufislamkacar/cen303-html-css-egitim-sitesi (her adım ayrı commit) |
| `css/`, `js/`, `img/` klasörleri | Bkz. "Klasör yapısı" |
| Yayın | GitHub Pages: https://yusufislamkacar.github.io/cen303-html-css-egitim-sitesi/ |

## Kullanılan API / veri

Harici bir API kullanılmadı; API anahtarı yoktur. Ders içerikleri projedeki `data/dersler.json` dosyasındadır ve `fetch` + `async/await` ile okunur. Her ders şu alanlardan oluşur:

| Alan | Açıklama |
|---|---|
| `id` | Ders adresinde kullanılan kimlik (`ders.html?id=kenarlik`) |
| `baslik`, `ozet`, `aciklama` | Kartta ve ders sayfasında görünen metinler |
| `kategori` | `html`, `secici`, `stil`, `kutu`, `duzen` |
| `etiketler` | Aramada kullanılan anahtar kelimeler |
| `kaynak` | Dersin dayandığı BTK Akademi alıştırma dosyası |
| `kod` | Kod örneği; ders sayfasında hem metin olarak hem de canlı önizlemede gösterilir |

`localStorage` üç bilgi saklar: tema tercihi (`tema`), favori dersler (`favoriDersler`) ve kod editöründe değiştirilen kodlar (`kodTaslagi:<ders-id>`).

Kod editöründeki önizleme `sandbox="allow-same-origin"` ayarlı bir `iframe` içinde çalışır; `allow-scripts` verilmediği için kullanıcının yazdığı `<script>` etiketleri ve `onerror` gibi olay nitelikleri çalışmaz, yalnızca HTML ve CSS işlenir.

İletişim formu bir sunucuya veri göndermez; doğrulama ve geri bildirim tarayıcıda yapılır.

## Ekran görüntüleri

Masaüstü görüntüleri 1280 piksel, telefon görüntüleri 390 piksel genişlikte çekilmiştir. Dosyalar `img/ekran-goruntuleri/` klasöründedir.

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana sayfa | <img src="img/ekran-goruntuleri/ana-sayfa-masaustu.png" alt="Ana sayfanın masaüstü görünümü: tanıtım bölümü ve konu kartları" width="480"> | <img src="img/ekran-goruntuleri/ana-sayfa-telefon.png" alt="Ana sayfanın telefon görünümü: menü düğmesi ve alt alta dizilen kartlar" width="180"> |
| Dersler | <img src="img/ekran-goruntuleri/dersler-masaustu.png" alt="Dersler sayfasının masaüstü görünümü: arama, kategori filtresi ve ders kartları" width="480"> | <img src="img/ekran-goruntuleri/dersler-telefon.png" alt="Dersler sayfasının telefon görünümü: filtreler alt alta" width="180"> |
| Ders (kod editörü) | <img src="img/ekran-goruntuleri/ders-masaustu.png" alt="Ders sayfasının masaüstü görünümü: kod editörü ve yanında canlı önizleme" width="480"> | <img src="img/ekran-goruntuleri/ders-telefon.png" alt="Ders sayfasının telefon görünümü: açıklama ve kod editörü" width="180"> |
| İletişim | <img src="img/ekran-goruntuleri/iletisim-masaustu.png" alt="İletişim sayfasının masaüstü görünümü: form ve yanında bilgi kutusu" width="480"> | <img src="img/ekran-goruntuleri/iletisim-telefon.png" alt="İletişim sayfasının telefon görünümü: form alanları" width="180"> |

## Yapay zekâ kullanımı beyanı

Bu projede yapay zekâ aracı olarak Claude (Anthropic) kullanılmıştır. Sayfa iskeletleri, stil dosyası ve JavaScript kodları yapay zekâ aracı yardımıyla yazılmış; BTK Akademi eğitiminde yazdığım alıştırma kodları incelenip özetlenerek ders içeriklerine dönüştürülmüştür. README ve ekran görüntüleri de yapay zekâ aracı yardımıyla hazırlanmıştır. Projenin konusu, kapsamı ve eklenecek özellikler tarafımdan belirlenmiş; site tarafımdan test edilerek yayına alınmıştır.

## Yerelde çalıştırma

`fetch` ile `data/dersler.json` okunduğu için dosyayı doğrudan açmak yerine VS Code **Live Server** eklentisiyle açın.
