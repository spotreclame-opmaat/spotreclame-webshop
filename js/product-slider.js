window.initProductSlider = function (slider) {

  if (!slider || slider.productSlider) return;

  const track = slider.querySelector(".product-slider-track");
  const images = Array.from(track.querySelectorAll("img"));
  const dots = slider.querySelector(".product-slider-dots");

  if (!images.length) return;

  let current = 0;

  function updateDots() {

    Array.from(dots.children).forEach((dot, index) => {
      dot.classList.toggle("active", index === current);
      dot.setAttribute("aria-current", index === current);
    });

  }

  function goTo(index) {

    current = (index + images.length) % images.length;

    track.scrollTo({
      left: current * track.clientWidth,
      behavior: "smooth"
    });

    updateDots();

  }

  dots.innerHTML = "";

  images.forEach((img, index) => {

    const dot = document.createElement("button");

    dot.type = "button";
    dot.setAttribute("aria-label", img.alt);

    dot.addEventListener("click", () => {
      goTo(index);
    });

    dots.appendChild(dot);

  });

  slider.querySelector(".product-slider-prev")
    .addEventListener("click", () => goTo(current - 1));

  slider.querySelector(".product-slider-next")
    .addEventListener("click", () => goTo(current + 1));

  track.addEventListener("scroll", () => {

    if (!track.clientWidth) return;

    current = Math.round(
      track.scrollLeft / track.clientWidth
    );

    updateDots();

  });

  slider.productSlider = {

    goTo,

    select(key, variant) {

      images.forEach(img => {

        if (variant && img.dataset[variant]) {
          img.src = img.dataset[variant];
        }

      });

      const index = images.findIndex(
        img => img.dataset.key === key
      );

      if (index >= 0) {
        goTo(index);
      }

    }

  };

  updateDots();

};

document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".product-slider")
    .forEach(window.initProductSlider);

});
