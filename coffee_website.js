const navLinks = document.querySelectorAll(".nav_Menu .nav_item_link");
const Menu_Open_Button = document.querySelector("#Menu-open-button");
const Menu_Close_Button = document.querySelector("#Menu-close-button");

// Toggle mobile menu visibillity
Menu_Open_Button.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

// Close menu when the close button link is clicked
Menu_Close_Button.addEventListener("click", () => Menu_Open_Button.click());

// Close menu when the nav button link is clicked
navLinks.forEach((Link) => {
  Link.addEventListener("click", () => Menu_Open_Button.click());
});

// Initialize Swiper
const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
