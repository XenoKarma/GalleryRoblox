const darkToggle = document.getElementById("darkToggle");
const body = document.body;

// Dark mode toggle
darkToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  darkToggle.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Modal
const modal = document.getElementById("myModal");
const modalImg = document.getElementById("modalImg");
const images = document.querySelectorAll(".gallery img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// Fungsi untuk tampilkan gambar dengan efek fade
function showImage(index) {
  modalImg.classList.remove("show"); // reset
  setTimeout(() => {
    modalImg.src = images[index].src;
    modalImg.classList.add("show");
  }, 100);
}

// Klik gambar → buka modal
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    currentIndex = index;
    showImage(currentIndex);
  });
});

// Tutup modal
closeBtn.onclick = () => { modal.style.display = "none"; };
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

// Tombol prev/next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (modal.style.display === "flex") {
    if (e.key === "Escape") {
      modal.style.display = "none";
    } else if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    } else if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }
  }
});


// Music toggle guys
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play();
    musicToggle.textContent = "⏸️"; // ubah ikon jadi pause
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🎵"; // kembali ke ikon musik
  }
  isPlaying = !isPlaying;
});
bgMusic.volume = 0.2; // set volume ke 20%
