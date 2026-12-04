// ---------- Tahun otomatis di footer ----------
document.getElementById("tahun").textContent = new Date().getFullYear();

// ---------- Menu untuk layar kecil ----------
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const terbuka = menu.classList.toggle("buka");
  menuBtn.setAttribute("aria-expanded", terbuka);
});

// Tutup menu setelah salah satu link diklik
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("buka");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ---------- Tandai link menu sesuai bagian yang sedang dilihat ----------
const bagianList = document.querySelectorAll("main section[id]");
const linkMenu = document.querySelectorAll(".menu a");

function tandaiAktif() {
  let idAktif = bagianList[0].id;
  bagianList.forEach((bagian) => {
    if (window.scrollY >= bagian.offsetTop - 120) idAktif = bagian.id;
  });
  // Kalau sudah di paling bawah, anggap bagian terakhir yang aktif
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
    idAktif = bagianList[bagianList.length - 1].id;
  }
  linkMenu.forEach((link) => {
    link.classList.toggle("aktif", link.getAttribute("href") === "#" + idAktif);
  });
}
window.addEventListener("scroll", tandaiAktif);
tandaiAktif();

// ---------- Validasi form kontak ----------
const form = document.getElementById("form-kontak");
const status = document.getElementById("status");

function setError(idInput, teks) {
  const input = document.getElementById(idInput);
  document.getElementById("err-" + idInput).textContent = teks;
  input.closest(".field").classList.toggle("salah", teks !== "");
  return teks === "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "";

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const okNama = setError("nama", nama === "" ? "Nama wajib diisi." : "");
  const okEmail = setError(
    "email",
    email === "" ? "Email wajib diisi." : !polaEmail.test(email) ? "Format email belum benar." : ""
  );
  const okPesan = setError(
    "pesan",
    pesan === "" ? "Pesan wajib diisi." : pesan.length < 10 ? "Pesan minimal 10 karakter." : ""
  );

  if (okNama && okEmail && okPesan) {
    // Form ini belum terhubung ke server, jadi hanya menampilkan konfirmasi.
    status.textContent = "Terima kasih, " + nama + "! Pesanmu sudah tercatat.";
    form.reset();
  }
});
