// Map interaction
const countries = document.querySelectorAll(".about__country");
const mapPaths = document.querySelectorAll(".map__country");
const countriesList = document.querySelector(".about__countries");

function setActiveCountry(id) {
  mapPaths.forEach((path) => {
    path.classList.toggle("map__country--active", path.id === id);
  });

  countries.forEach((country) => {
    country.classList.toggle(
      "about__country--active",
      country.dataset.country === id,
    );
  });
}

countries.forEach((country) => {
  country.addEventListener("mouseenter", () => {
    setActiveCountry(country.dataset.country);
  });

  country.addEventListener("click", () => {
    setActiveCountry(country.dataset.country);
  });
});

countriesList.addEventListener("mouseleave", () => {
  setActiveCountry("KZ");
});

// Slider
const slider = document.querySelector(".solutions__slider");
const track = document.querySelector(".solutions__track");
const cards = track ? track.querySelectorAll(".sol-card") : [];
const prevBtn = document.querySelector(".solutions__btn--prev");
const nextBtn = document.querySelector(".solutions__btn--next");

if (slider && track && cards.length && prevBtn && nextBtn) {
  const minIndex = 0;
  const maxIndex = cards.length - 1;
  const autoplayInterval = 6500;
  let activeIndex = 1;
  let autoplayTimer = null;

  function update() {
    requestAnimationFrame(() => {
      const trackStyles = window.getComputedStyle(track);
      const gap =
        parseFloat(trackStyles.columnGap) || parseFloat(trackStyles.gap) || 0;

      let activeCenter = 0;
      for (let i = 0; i < activeIndex; i += 1) {
        activeCenter += cards[i].offsetWidth + gap;
      }
      activeCenter += cards[activeIndex].offsetWidth / 2;

      const sliderWidth = slider.clientWidth;
      const offset = activeCenter - sliderWidth / 2;

      track.style.transform = `translateX(${-offset}px)`;

      prevBtn.disabled = activeIndex <= minIndex;
      nextBtn.disabled = activeIndex >= maxIndex;
    });
  }

  function goPrev() {
    if (activeIndex > minIndex) {
      activeIndex -= 1;
      update();
    }
  }

  function goNext() {
    if (activeIndex < maxIndex) {
      activeIndex += 1;
      update();
    }
  }

  function autoAdvance() {
    activeIndex = activeIndex >= maxIndex ? minIndex : activeIndex + 1;
    update();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(autoAdvance, autoplayInterval);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  prevBtn.addEventListener("click", () => {
    goPrev();
    restartAutoplay();
  });
  nextBtn.addEventListener("click", () => {
    goNext();
    restartAutoplay();
  });

  prevBtn.addEventListener("touchend", (e) => {
    e.preventDefault();
    goPrev();
    restartAutoplay();
  });
  nextBtn.addEventListener("touchend", (e) => {
    e.preventDefault();
    goNext();
    restartAutoplay();
  });

  window.addEventListener("resize", update);
  update();
  startAutoplay();
}

// Sleepy
let observer = new IntersectionObserver(
  (elements) => {
    elements.forEach((el) => {
      if (el.intersectionRatio > 0.3) {
        el.target.classList.remove("is-sleeping");
      } else {
        el.target.classList.add("is-sleeping");
      }
    });
  },
  { threshold: [0, 0.5] },
);

document.querySelectorAll(".sleepy").forEach((el) => {
  el.classList.add("is-sleeping");
  observer.observe(el);
});

// Current year
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
