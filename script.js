const carousel = document.querySelector('.carousel');
const cards = document.querySelectorAll('.carousel .card');

if (carousel) {
  carousel.addEventListener('scroll', () => {
    const center = carousel.scrollLeft + carousel.offsetWidth / 2;
    cards.forEach((card) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(center - cardCenter);
      if (distance < 150) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formWebinar");
  if (!form) return; // biar aman kalau script dipakai di halaman lain

  const nama   = document.getElementById("nama");
  const email  = document.getElementById("email");
  const nohp   = document.getElementById("nohp");
  const topik  = document.getElementById("topik");
  const setuju = document.getElementById("setuju");

  const errorNama   = document.getElementById("errorNama");
  const errorEmail  = document.getElementById("errorEmail");
  const errorNohp   = document.getElementById("errorNohp");
  const errorTopik  = document.getElementById("errorTopik");
  const errorSetuju = document.getElementById("errorSetuju");

  // ========== 1. Validasi SAAT SUBMIT ==========
  form.addEventListener("submit", function (event) {
    let valid = true;

    // Nama: wajib, minimal 3 karakter
    if (nama.value.trim().length < 3) {
      errorNama.textContent = "Nama minimal 3 karakter.";
      valid = false;
    } else {
      errorNama.textContent = "";
    }

    // Email: wajib, valid, dan BUKAN yahoo.com
    const emailValue   = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // format email umum
    const domain       = emailValue.split("@")[1]?.toLowerCase();

    if (!emailPattern.test(emailValue)) {
      errorEmail.textContent = "Format email tidak valid.";
      valid = false;
    } else if (domain === "yahoo.com") {
      errorEmail.textContent = "Email tidak boleh menggunakan domain yahoo.com.";
      valid = false;
    } else {
      errorEmail.textContent = "";
    }

    // No HP: wajib dan hanya angka
    const nohpValue = nohp.value.trim();
    const hpPattern = /^[0-9]+$/;
    if (nohpValue === "") {
      errorNohp.textContent = "No HP wajib diisi.";
      valid = false;
    } else if (!hpPattern.test(nohpValue)) {
      errorNohp.textContent = "No HP hanya boleh berisi angka.";
      valid = false;
    } else {
      errorNohp.textContent = "";
    }

    // Topik webinar: wajib pilih
    if (topik.value === "") {
      errorTopik.textContent = "Silakan pilih salah satu topik webinar.";
      valid = false;
    } else {
      errorTopik.textContent = "";
    }

    // Checkbox syarat & ketentuan: wajib dicentang
    if (!setuju.checked) {
      errorSetuju.textContent = "Anda harus menyetujui syarat & ketentuan.";
      valid = false;
    } else {
      errorSetuju.textContent = "";
    }

    if (!valid) {
      event.preventDefault(); // blok submit kalau ada error
    } else {
      event.preventDefault(); // untuk praktikum, jangan benar-benar kirim
      alert(nama.value.trim() + " berhasil mendaftar webinar");
      form.reset();
      // Reset error messages
      errorNama.textContent = "";
      errorEmail.textContent = "";
      errorNohp.textContent = "";
      errorTopik.textContent = "";
      errorSetuju.textContent = "";
    }
  });

  // ========== 2. Validasi REAL-TIME ==========

  // Nama: blur
  nama.addEventListener("blur", function () {
    if (this.value.trim().length < 3) {
      errorNama.textContent = "Nama minimal 3 karakter.";
    } else {
      errorNama.textContent = "";
    }
  });

  // Email: blur
  email.addEventListener("blur", function () {
    const emailValue   = this.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const domain       = emailValue.split("@")[1]?.toLowerCase();

    if (!emailPattern.test(emailValue)) {
      errorEmail.textContent = "Format email tidak valid.";
    } else if (domain === "yahoo.com") {
      errorEmail.textContent = "Email tidak boleh menggunakan domain yahoo.com.";
    } else {
      errorEmail.textContent = "";
    }
  });

  // No HP: input
  nohp.addEventListener("input", function () {
    const value = this.value.trim();
    const hpPattern = /^[0-9]+$/;

    if (value === "") {
      errorNohp.textContent = "No HP wajib diisi.";
    } else if (!hpPattern.test(value)) {
      errorNohp.textContent = "No HP hanya boleh berisi angka.";
    } else {
      errorNohp.textContent = "";
    }
  });

  // Topik: change
  topik.addEventListener("change", function () {
    if (this.value === "") {
      errorTopik.textContent = "Silakan pilih salah satu topik webinar.";
    } else {
      errorTopik.textContent = "";
    }
  });

  // Checkbox: change
  setuju.addEventListener("change", function () {
    if (this.checked) {
      errorSetuju.textContent = "";
    } else {
      errorSetuju.textContent = "Anda harus menyetujui syarat & ketentuan.";
    }
  });
});

// ========== EVENT JQUERY ==========
$(function () {
  const PRIMARY_ACCENT = "#415c85";

  // Event 1: sorot link navbar saat hover/focus untuk umpan balik visual cepat
  $(".navbar .nav-link").on("mouseenter focus", function () {
    $(this).addClass("fw-semibold text-warning");
  }).on("mouseleave blur", function () {
    $(this).removeClass("fw-semibold text-warning");
  });

  // Event 2: beri efek interaktif pada kartu keunggulan agar terasa responsif
  $(".keunggulan-item").on("mouseenter", function () {
    $(this).addClass("shadow-lg").css({ borderColor: PRIMARY_ACCENT, borderWidth: "2px", borderStyle: "solid" });
  }).on("mouseleave", function () {
    $(this).removeClass("shadow-lg").css({ borderColor: "", borderWidth: "", borderStyle: "" });
  });

  // Event 3: bantu pengguna melihat fokus field form webinar
  const $form = $("#formWebinar");
  if ($form.length) {
    $form.find("input, select").on("focus", function () {
      $(this).css("box-shadow", "0 0 0 0.25rem rgba(65, 92, 133, 0.35)");
    }).on("blur", function () {
      $(this).css("box-shadow", "");
    });
  }
});
