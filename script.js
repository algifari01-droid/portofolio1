// Contoh: Menampilkan pesan di konsol saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  console.log("Portofolio siap!");
});

document.addEventListener("DOMContentLoaded", () => {
  const fabWrapper = document.querySelector(".fab-wrapper");

  // Klik untuk toggle di mobile
  fabWrapper.addEventListener("click", () => {
    // Kita tidak butuh banyak kode karena CSS hover sudah cukup untuk desktop.
    // Kode ini hanya berjaga-jaga jika ingin menambahkan class 'active' nantinya.
    console.log("Menu diakses");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const fabWrapper = document.querySelector(".fab-wrapper");
  const fabItems = document.querySelectorAll(".fab-item");

  // Efek klik untuk pengguna Mobile
  // (Karena di mobile tidak ada hover, kita bisa trigger dengan klik)
  document.querySelector(".fab-main").addEventListener("click", (e) => {
    e.stopPropagation(); // Mencegah event bubbling
    fabWrapper.classList.toggle("active");
  });

  // Menutup menu setelah klik salah satu link
  fabItems.forEach((item) => {
    item.addEventListener("click", () => {
      fabWrapper.classList.remove("active");
    });
  });

  // Klik di luar menu untuk menutup
  document.addEventListener("click", () => {
    fabWrapper.classList.remove("active");
  });
});
