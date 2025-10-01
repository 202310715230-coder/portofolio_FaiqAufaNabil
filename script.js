// ========== 1. Efek Typing ==========
const typingText = document.getElementById("typing-text");
const roles = ["Web Developer", "UI/UX Designer", "Freelancer"]; // bisa kamu ubah sesuai keahlianmu
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex--);
        if (charIndex < 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    } else {
        typingText.textContent = currentRole.substring(0, charIndex++);
        if (charIndex > currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000); // jeda sebelum hapus
            return;
        }
    }
    setTimeout(typeEffect, isDeleting ? 100 : 150);
}
typeEffect();


// ========== 2. Tahun Otomatis di Footer ==========
document.getElementById("current-year").textContent = new Date().getFullYear();


// ========== 3. Form Kontak ==========
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // cegah reload

    // Ambil nilai input
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    // Validasi sederhana
    if (!nama || !email || !pesan) {
        statusMessage.textContent = "⚠️ Semua field wajib diisi!";
        statusMessage.style.color = "orange";
        return;
    }

    if (!validateEmail(email)) {
        statusMessage.textContent = "⚠️ Format email tidak valid!";
        statusMessage.style.color = "orange";
        return;
    }

    // Jika valid → tampilkan pesan sukses
    statusMessage.textContent = "✅ Pesan berhasil dikirim! Terima kasih, " + nama;
    statusMessage.style.color = "lightgreen";

    // Reset form
    form.reset();
});

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


// ========== 4. Smooth Scroll ==========
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        if (this.getAttribute("href").startsWith("#")) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 60, // biar ga ketutup header
                    behavior: "smooth"
                });
            }
        }
    });
});
