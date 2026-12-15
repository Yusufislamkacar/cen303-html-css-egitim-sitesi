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
└── img/              Logo ve ders görselleri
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

_(eklenecek)_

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

_(eklenecek)_

## Yapay zekâ kullanımı beyanı

_(eklenecek)_

## Yerelde çalıştırma

`fetch` ile `data/dersler.json` okunduğu için dosyayı doğrudan açmak yerine VS Code **Live Server** eklentisiyle açın.
