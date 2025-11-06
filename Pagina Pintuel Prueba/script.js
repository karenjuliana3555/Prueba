let index = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slider = document.getElementById("slider");

// Mostrar slide según índice
function showSlide(n) {
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === n);
    dots[i].classList.toggle("active", i === n);
  });
}

// Avanzar automáticamente
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

// Auto
let interval = setInterval(nextSlide, 5000);

// Control con puntos
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
    resetTimer();
  });
});

// Reset temporizador
function resetTimer() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 6000);
}

/* --- DESLIZAR CON MOUSE / TÁCTIL --- */
let startX = 0;
let endX = 0;

slider.addEventListener("mousedown", e => (startX = e.clientX));
slider.addEventListener("mouseup", e => {
  endX = e.clientX;
  handleSwipe();
});

slider.addEventListener("touchstart", e => (startX = e.touches[0].clientX));
slider.addEventListener("touchend", e => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

function handleSwipe() {
  const diff = endX - startX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      index = (index - 1 + slides.length) % slides.length;
    } else {
      index = (index + 1) % slides.length;
    }
    showSlide(index);
    resetTimer();
  }
}

/* --- CAMBIO DE IDIOMA --- */
const langBtn = document.getElementById("langBtn");
let currentLang = "es";

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-es]").forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });

  document.querySelectorAll(".menu a").forEach(el => {
  el.textContent = el.getAttribute(`data-${currentLang}`);
  });

  document.querySelector(".search-input").placeholder =
    currentLang === "es" ? "Buscar" : "Search";
});