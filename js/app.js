const VERI_ADRESI = "data/dersler.json";
const TEMA_ANAHTARI = "tema";
const FAVORI_ANAHTARI = "favoriDersler";
const TASLAK_ONEKI = "kodTaslagi:";
const ONIZLEME_GECIKMESI_MS = 300;

const KATEGORI_ADLARI = {
  html: "HTML Temelleri",
  secici: "CSS Seçicileri",
  stil: "Metin ve Bileşen Stilleri",
  kutu: "Kutu Modeli",
  duzen: "Sayfa Düzeni ve Responsive",
};

const E_POSTA_DESENI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ===== Ortak: mobil menü ve tema ===== */

function menuyuHazirla() {
  const dugme = document.getElementById("menu-dugmesi");
  const menu = document.getElementById("ana-menu");

  function menuyuAyarla(acik) {
    menu.classList.toggle("acik", acik);
    dugme.setAttribute("aria-expanded", String(acik));
    dugme.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
  }

  dugme.addEventListener("click", () => {
    menuyuAyarla(!menu.classList.contains("acik"));
  });

  document.addEventListener("keydown", (olay) => {
    if (olay.key === "Escape" && menu.classList.contains("acik")) {
      menuyuAyarla(false);
      dugme.focus();
    }
  });
}

function temayiHazirla() {
  const dugme = document.getElementById("tema-dugmesi");
  const kok = document.documentElement;

  function dugmeyiGuncelle() {
    const karanlik = kok.classList.contains("karanlik");
    dugme.setAttribute("aria-pressed", String(karanlik));
    dugme.setAttribute("aria-label", karanlik ? "Açık moda geç" : "Karanlık moda geç");
  }

  dugme.addEventListener("click", () => {
    const karanlik = kok.classList.toggle("karanlik");
    localStorage.setItem(TEMA_ANAHTARI, karanlik ? "karanlik" : "acik");
    dugmeyiGuncelle();
  });

  dugmeyiGuncelle();
}

/* ===== Ortak: veri, favoriler, durum mesajı ===== */

async function dersleriGetir() {
  const yanit = await fetch(VERI_ADRESI);
  if (!yanit.ok) {
    throw new Error(`Sunucu ${yanit.status} kodu döndürdü`);
  }
  return yanit.json();
}

function favorileriGetir() {
  try {
    const kayit = JSON.parse(localStorage.getItem(FAVORI_ANAHTARI));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

function favoriyiDegistir(dersId) {
  const favoriler = favorileriGetir();
  const sira = favoriler.indexOf(dersId);
  if (sira === -1) {
    favoriler.push(dersId);
  } else {
    favoriler.splice(sira, 1);
  }
  localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  return sira === -1;
}

function durumuGoster(eleman, mesaj, tur = "") {
  eleman.textContent = mesaj;
  eleman.className = tur ? `durum ${tur}` : "durum";
}

/* ===== Dersler sayfası: liste, arama, filtre ===== */

function yildiziGuncelle(dugme, favoriMi) {
  dugme.textContent = favoriMi ? "★" : "☆";
  dugme.classList.toggle("aktif", favoriMi);
  dugme.setAttribute("aria-pressed", String(favoriMi));
  dugme.setAttribute(
    "aria-label",
    `${dugme.dataset.baslik} dersini ${favoriMi ? "favorilerden çıkar" : "favorilere ekle"}`
  );
}

function dersKartiOlustur(ders, favoriMi) {
  const kart = document.createElement("article");
  kart.className = "kart ders-karti";

  const ust = document.createElement("div");
  ust.className = "ders-karti-ust";

  const etiket = document.createElement("p");
  etiket.className = "etiket";
  etiket.textContent = KATEGORI_ADLARI[ders.kategori];

  const yildiz = document.createElement("button");
  yildiz.type = "button";
  yildiz.className = "favori-yildiz";
  yildiz.dataset.id = ders.id;
  yildiz.dataset.baslik = ders.baslik;
  yildiziGuncelle(yildiz, favoriMi);

  ust.append(etiket, yildiz);

  const baslik = document.createElement("h3");
  baslik.textContent = ders.baslik;

  const ozet = document.createElement("p");
  ozet.textContent = ders.ozet;

  const baglanti = document.createElement("a");
  baglanti.href = `ders.html?id=${encodeURIComponent(ders.id)}`;
  baglanti.textContent = "Dersi aç";

  kart.append(ust, baslik, ozet, baglanti);
  return kart;
}

function aramayaUyarMi(ders, arananMetin) {
  if (arananMetin === "") {
    return true;
  }
  const icerik = [ders.baslik, ders.ozet, ...ders.etiketler].join(" ").toLocaleLowerCase("tr");
  return icerik.includes(arananMetin);
}

async function dersListesiniHazirla() {
  const liste = document.getElementById("ders-listesi");
  if (!liste) {
    return;
  }

  const durum = document.getElementById("durum");
  const filtreFormu = document.getElementById("filtre-formu");
  const aramaKutusu = document.getElementById("arama");
  const kategoriSecimi = document.getElementById("kategori");
  const sadeceFavoriler = document.getElementById("sadece-favoriler");

  const adrestekiKategori = new URLSearchParams(location.search).get("kategori");
  if (Object.hasOwn(KATEGORI_ADLARI, adrestekiKategori ?? "")) {
    kategoriSecimi.value = adrestekiKategori;
  }

  durumuGoster(durum, "Dersler yükleniyor...", "yukleniyor");
  let dersler;
  try {
    dersler = await dersleriGetir();
  } catch (hata) {
    durumuGoster(durum, `Dersler yüklenemedi. Sayfayı yenileyip tekrar deneyin. (${hata.message})`, "hata");
    return;
  }

  function listele() {
    const arananMetin = aramaKutusu.value.trim().toLocaleLowerCase("tr");
    const kategori = kategoriSecimi.value;
    const favoriler = favorileriGetir();

    const sonuclar = dersler.filter(
      (ders) =>
        (kategori === "hepsi" || ders.kategori === kategori) &&
        (!sadeceFavoriler.checked || favoriler.includes(ders.id)) &&
        aramayaUyarMi(ders, arananMetin)
    );

    liste.replaceChildren(...sonuclar.map((ders) => dersKartiOlustur(ders, favoriler.includes(ders.id))));

    if (sonuclar.length === 0) {
      const ipucu = sadeceFavoriler.checked && favoriler.length === 0
        ? "Henüz favori dersin yok. Bir dersin yıldızına tıklayarak ekleyebilirsin."
        : "Aramanla eşleşen ders bulunamadı. Farklı bir kelime veya kategori dene.";
      durumuGoster(durum, ipucu);
    } else {
      durumuGoster(durum, `${sonuclar.length} ders listeleniyor.`);
    }
  }

  aramaKutusu.addEventListener("input", listele);
  sadeceFavoriler.addEventListener("change", listele);
  kategoriSecimi.addEventListener("change", () => {
    const adres = new URL(location.href);
    if (kategoriSecimi.value === "hepsi") {
      adres.searchParams.delete("kategori");
    } else {
      adres.searchParams.set("kategori", kategoriSecimi.value);
    }
    history.replaceState(null, "", adres);
    listele();
  });

  filtreFormu.addEventListener("submit", (olay) => {
    olay.preventDefault();
  });

  liste.addEventListener("click", (olay) => {
    const yildiz = olay.target.closest(".favori-yildiz");
    if (!yildiz) {
      return;
    }
    const eklendi = favoriyiDegistir(yildiz.dataset.id);
    if (sadeceFavoriler.checked) {
      listele();
    } else {
      yildiziGuncelle(yildiz, eklendi);
    }
  });

  listele();
}

/* ===== Ders detay sayfası ===== */

// Önizlemedeki bağlantılar çerçevenin içinde sitenin kendisini açmasın; sayfa içi (#) bağlantılar yalnızca kaydırsın.
function onizlemeBaglantilariniYonet(cerceve) {
  cerceve.addEventListener("load", () => {
    const belge = cerceve.contentDocument;
    belge.addEventListener("click", (olay) => {
      const baglanti = olay.target.closest("a[href]");
      if (!baglanti) {
        return;
      }
      olay.preventDefault();
      const href = baglanti.getAttribute("href");
      if (href.length > 1 && href.startsWith("#")) {
        belge.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function kodEditorunuHazirla(ders) {
  const editor = document.getElementById("ders-kod");
  const onizleme = document.getElementById("ders-onizleme");
  const sifirlaDugmesi = document.getElementById("sifirla-dugmesi");
  const kopyalaDugmesi = document.getElementById("kopyala-dugmesi");
  const editorDurumu = document.getElementById("editor-durum");
  const taslakAnahtari = TASLAK_ONEKI + ders.id;

  let bekleyenGuncelleme;
  let tabIleCikilacak = false;

  function onizlemeyiGuncelle() {
    onizleme.srcdoc = editor.value;
    const degistirildi = editor.value !== ders.kod;
    if (degistirildi) {
      localStorage.setItem(taslakAnahtari, editor.value);
    } else {
      localStorage.removeItem(taslakAnahtari);
    }
    sifirlaDugmesi.disabled = !degistirildi;
  }

  onizlemeBaglantilariniYonet(onizleme);

  const kayitliTaslak = localStorage.getItem(taslakAnahtari);
  editor.value = kayitliTaslak ?? ders.kod;
  onizlemeyiGuncelle();
  if (kayitliTaslak !== null) {
    editorDurumu.textContent = "Daha önce yaptığın değişiklikler yüklendi. Orijinal kod için Sıfırla'ya bas.";
  }

  // Her tuşta değil, yazmaya ara verince güncellenir; böylece önizleme sürekli yeniden yüklenmez.
  editor.addEventListener("input", () => {
    clearTimeout(bekleyenGuncelleme);
    bekleyenGuncelleme = setTimeout(onizlemeyiGuncelle, ONIZLEME_GECIKMESI_MS);
  });

  // Tab girinti ekler; klavye kullanıcısı editörde sıkışmasın diye Esc'den sonraki Tab odağı dışarı taşır.
  editor.addEventListener("keydown", (olay) => {
    if (olay.key === "Escape") {
      tabIleCikilacak = true;
      return;
    }
    if (olay.key === "Tab" && !olay.shiftKey && !tabIleCikilacak) {
      olay.preventDefault();
      editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
      editor.dispatchEvent(new Event("input"));
    }
    tabIleCikilacak = false;
  });

  sifirlaDugmesi.addEventListener("click", () => {
    if (!confirm("Yaptığın değişiklikler silinip orijinal koda dönülsün mü?")) {
      return;
    }
    clearTimeout(bekleyenGuncelleme);
    editor.value = ders.kod;
    onizlemeyiGuncelle();
    editorDurumu.textContent = "Orijinal koda dönüldü.";
    editor.focus();
  });

  kopyalaDugmesi.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(editor.value);
      editorDurumu.textContent = "Kod panoya kopyalandı.";
    } catch {
      editor.focus();
      editor.select();
      editorDurumu.textContent = "Tarayıcı panoya erişime izin vermedi; kod seçildi, Ctrl+C ile kopyalayabilirsin.";
    }
  });
}

function favoriDugmesiniGuncelle(dugme, favoriMi) {
  dugme.setAttribute("aria-pressed", String(favoriMi));
  dugme.textContent = favoriMi ? "★ Favorilerden çıkar" : "☆ Favorilere ekle";
}

async function dersDetayiniHazirla() {
  const detay = document.getElementById("ders-detay");
  if (!detay) {
    return;
  }

  const durum = document.getElementById("durum");
  const dersId = new URLSearchParams(location.search).get("id");

  if (!dersId) {
    durumuGoster(durum, "Bir ders seçilmedi. Tüm dersler sayfasından bir ders seçin.", "hata");
    return;
  }

  durumuGoster(durum, "Ders yükleniyor...", "yukleniyor");
  let dersler;
  try {
    dersler = await dersleriGetir();
  } catch (hata) {
    durumuGoster(durum, `Ders yüklenemedi. Sayfayı yenileyip tekrar deneyin. (${hata.message})`, "hata");
    return;
  }

  const ders = dersler.find((aday) => aday.id === dersId);
  if (!ders) {
    durumuGoster(durum, "Aradığın ders bulunamadı. Tüm dersler sayfasından bir ders seçin.", "hata");
    return;
  }

  document.title = `${ders.baslik} | HTML & CSS Eğitim`;
  document.getElementById("ders-kategori").textContent = KATEGORI_ADLARI[ders.kategori];
  document.getElementById("ders-baslik").textContent = ders.baslik;
  document.getElementById("ders-aciklama").textContent = ders.aciklama;
  document.getElementById("ders-kaynak").textContent = ders.kaynak;
  kodEditorunuHazirla(ders);

  const favoriDugmesi = document.getElementById("favori-dugmesi");
  favoriDugmesiniGuncelle(favoriDugmesi, favorileriGetir().includes(ders.id));
  favoriDugmesi.addEventListener("click", () => {
    favoriDugmesiniGuncelle(favoriDugmesi, favoriyiDegistir(ders.id));
  });

  durumuGoster(durum, "");
  detay.hidden = false;
}

/* ===== İletişim formu ===== */

function hataMesajiniBul(alan, etiketMetni) {
  const deger = alan.value.trim();

  if (alan.required && deger === "") {
    return alan.tagName === "SELECT" ? `Lütfen bir ${etiketMetni.toLocaleLowerCase("tr")} seçin.` : `${etiketMetni} boş bırakılamaz.`;
  }
  if (alan.minLength > 0 && deger.length < alan.minLength) {
    return `${etiketMetni} en az ${alan.minLength} karakter olmalı (şu an ${deger.length}).`;
  }
  if (alan.type === "email" && !E_POSTA_DESENI.test(deger)) {
    return "Geçerli bir e-posta adresi girin (ör. ad@ornek.com).";
  }
  return "";
}

function iletisimFormunuHazirla() {
  const form = document.getElementById("iletisim-formu");
  if (!form) {
    return;
  }

  // HTML doğrulama nitelikleri yerinde kalır; JavaScript çalışınca hata mesajlarını alanların yanında biz gösteririz.
  form.noValidate = true;

  const sonuc = document.getElementById("form-sonuc");
  const alanlar = Array.from(form.querySelectorAll("input, select, textarea"));

  function alaniDogrula(alan) {
    const etiketMetni = form.querySelector(`label[for="${alan.id}"]`).textContent;
    const mesaj = hataMesajiniBul(alan, etiketMetni);
    const gecersiz = mesaj !== "";

    alan.closest(".form-alani").classList.toggle("gecersiz", gecersiz);
    alan.setAttribute("aria-invalid", String(gecersiz));
    document.getElementById(`${alan.id}-hata`).textContent = mesaj;
    return !gecersiz;
  }

  for (const alan of alanlar) {
    alan.addEventListener("blur", () => alaniDogrula(alan));
    alan.addEventListener("input", () => {
      if (alan.getAttribute("aria-invalid") === "true") {
        alaniDogrula(alan);
      }
    });
  }

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();

    const hepsiGecerli = alanlar.map(alaniDogrula).every(Boolean);
    if (!hepsiGecerli) {
      sonuc.textContent = "";
      sonuc.className = "form-sonuc";
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    const ad = form.elements.ad.value.trim();
    sonuc.className = "form-sonuc basarili";
    sonuc.textContent = `Teşekkürler ${ad}, mesajın alındı!`;
    form.reset();
    alanlar.forEach((alan) => alan.removeAttribute("aria-invalid"));
  });
}

menuyuHazirla();
temayiHazirla();
dersListesiniHazirla();
dersDetayiniHazirla();
iletisimFormunuHazirla();
