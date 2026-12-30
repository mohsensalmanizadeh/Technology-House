export function initSwiper() {
  new Swiper(".mySwiper", {
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    autoplay: {
      delay: 10000,
      disableOnInteraction: false,
    },
  });
}

export function sliderProduct() {
  // Product Slider
  var productSwiper = new Swiper(".productSwiper", {
    slidesPerView: 1,
    spaceBetween: 15,

    pagination: {
      el: ".productPagination",
      clickable: true,
    },

    breakpoints: {
      600: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 25,
      },
      1024: {
        slidesPerView: 5,
        spaceBetween: 30,
      },
    },
  });

  // Category Slider
  var categorySwiper = new Swiper(".categorySwiper", {
    slidesPerView: 2,
    spaceBetween: 10,

    pagination: {
      el: ".categoryPagination",
      clickable: true,
    },

    breakpoints: {
      600: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 5,
        spaceBetween: 25,
      },
    },
  });
}
