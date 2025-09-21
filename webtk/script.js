// Navigasi aktif
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Tombol Explore di index
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    alert("🌊 Ayo berpetualang ke Tebing Batu Hideung dengan semangat Moana!");
  });
}

// Map interaktif
const mapSection = document.getElementById("map");
if (mapSection) {
  mapSection.addEventListener("click", () => {
    alert("🏝️ Peta ini masih dummy. Gunakan Google Maps untuk navigasi nyata!");
  });
}

// Greeting Hero Animasi
window.addEventListener("load", () => {
  const heroTitle = document.querySelector(".hero h2");
  if (heroTitle) {
    setTimeout(() => {
      heroTitle.textContent = "🌴 Selamat Datang Penjelajah Samudra!";
    }, 2000);
  }
});
