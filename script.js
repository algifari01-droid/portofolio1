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

// Data Proyek untuk Popup
const projectDetails = {
  "Dream Forest": {
    img: "assets/images/project1.png",
    desc: "Dream Forest adalah game adventure 2D yang saya bangun dengan Godot Engine. Fokus utama proyek ini adalah sistem FSM (Finite State Machine) untuk NPC dan mekanik eksplorasi yang dinamis.",
  },
  "Blackboar AI": {
    img: "assets/images/project2.png",
    desc: "Proyek AI khusus untuk musuh babi hutan. Menggunakan logika patroli, deteksi area (LOS), dan transisi animasi yang halus saat menyerang pemain.",
  },
  "Web E-Commerce": {
    img: "assets/images/project3.png",
    desc: "Landing page modern untuk toko online. Dibuat dengan HTML, CSS, dan JS murni dengan fitur pencarian produk dan UI yang sepenuhnya responsif.",
  },
};

const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close-btn");

// Ambil semua tombol detail di section projects
document.querySelectorAll(".btn-small").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    // Cari judul dari card yang diklik
    const card = this.closest(".project-info");
    const title = card.querySelector("h3").innerText;
    const detail = projectDetails[title];

    if (detail) {
      modalBody.innerHTML = `
        <img src="${detail.img}" class="modal-detail-img">
        <h2>${title}</h2>
        <p>${detail.desc}</p>
        <div style="margin-top: 20px; text-align: right;">
          <a href="#" class="btn-primary" id="closeModalBtn">Oke, Mengerti</a>
        </div>
      `;
      modal.style.display = "block";

      // Event listener untuk tombol tutup di dalam modal
      document
        .getElementById("closeModalBtn")
        .addEventListener("click", (e) => {
          e.preventDefault();
          modal.style.display = "none";
        });
    }
  });
});

// Tutup modal jika klik tanda X
closeBtn.onclick = () => (modal.style.display = "none");

// Tutup modal jika klik di luar kotak modal
window.onclick = (event) => {
  if (event.target == modal) modal.style.display = "none";
};
