# HTML & CSS Eğitim Sitesi

- **Canlı site:** _(yayına alındığında eklenecek)_
- **GitHub deposu:** https://github.com/Yusufislamkacar/cen303-html-css-egitim-sitesi

## Amaç

BTK Akademi "Web ve Mobil Programlama" eğitimi sırasında hazırladığım HTML ve CSS örneklerini, konu konu gezilebilen, aranabilen ve favorilere eklenebilen bir eğitim sitesine dönüştüren CEN303 final projesi. Yalnızca HTML, CSS ve JavaScript kullanılmıştır (framework/kütüphane yok).

## Klasör yapısı

```
html-css-egitim-sitesi/
├── index.html        Ana sayfa
├── dersler.html      Ders listesi (arama, filtre, favoriler)
├── ders.html         Ders detayı (?id= ile seçilir)
├── iletisim.html     İletişim formu
├── css/style.css     Tek harici stil dosyası
├── js/app.js         Tüm JavaScript kodu
├── data/dersler.json Ders içerikleri (fetch ile okunur)
└── img/              Görseller
```

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` | Tanıtım bölümü, 5 konu kartı ve sitenin nasıl kullanılacağı. |
| `dersler.html` | Tüm dersler; arama kutusu, kategori filtresi ve "sadece favoriler" seçeneği. |
| `ders.html` | Seçilen dersin açıklaması, kod örneği ve canlı önizlemesi; favorilere ekleme düğmesi. |
| `iletisim.html` | Doğrulamalı iletişim formu (ad, e-posta, konu, mesaj). |

Tüm sayfalarda aynı üst menü (`header` + `nav`), `main` ve `footer` bulunur.

## Gereksinimlerin karşılandığı yerler

_(eklenecek)_

## Kullanılan API / veri

_(eklenecek)_

## Ekran görüntüleri

_(eklenecek)_

## Yapay zekâ kullanımı beyanı

_(eklenecek)_

## Yerelde çalıştırma

`fetch` ile `data/dersler.json` okunduğu için dosyayı doğrudan açmak yerine VS Code **Live Server** eklentisiyle açın.
