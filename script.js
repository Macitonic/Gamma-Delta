// Script to change nav background on scroll
const header = document.getElementById("header");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".material-icons");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Theme toggle functionality
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.textContent = "light_mode";
  } else {
    themeIcon.textContent = "dark_mode";
  }
});

// Testimonials Slider Functionality
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("testimonialsTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const indicatorsContainer = document.getElementById("sliderIndicators");

  const slides = document.querySelectorAll(".testimonials-slide");
  const slideCount = slides.length;
  let currentSlide = 0;

  // Create indicators
  function createIndicators() {
    indicatorsContainer.innerHTML = "";
    for (let i = 0; i < slideCount; i++) {
      const indicator = document.createElement("button");
      indicator.className = "slider-indicator";
      if (i === 0) indicator.classList.add("active");
      indicator.addEventListener("click", () => goToSlide(i));
      indicatorsContainer.appendChild(indicator);
    }
  }

  // Update indicators
  function updateIndicators() {
    const indicators = document.querySelectorAll(".slider-indicator");
    indicators.forEach((indicator, index) => {
      if (index === currentSlide) {
        indicator.classList.add("active");
      } else {
        indicator.classList.remove("active");
      }
    });
  }

  // Go to specific slide
  function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    const slideWidth = slides[0].offsetWidth + 32; // width + gap
    track.scrollTo({
      left: slideIndex * slideWidth,
      behavior: "smooth",
    });
    updateIndicators();
  }

  // Next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    goToSlide(currentSlide);
  }

  // Previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    goToSlide(currentSlide);
  }

  // Event listeners
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);

  // Initialize
  createIndicators();

  // Auto-scroll (optional)
  // setInterval(nextSlide, 5000);
});


//Form Submission