// Sayfa çizilmeden önce çalışır; kayıtlı karanlık tema her geçişte açık renk parlaması olmadan uygulanır.
if (localStorage.getItem("tema") === "karanlik") {
  document.documentElement.classList.add("karanlik");
}
