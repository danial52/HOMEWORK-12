const swiper = new Swiper(".mySwiper", {
  // slidesPerView: 1,
  // slidesPerGroup: 1,
  grabCursor: true,
  keyboard: {
    enabled: true,
  },
  spaceBetween: 34,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination3",
    clickable: true,
  },
  breakpoints: {
    528: {
      slidesPerView: 1,
      slidesPerGroup: 1,
    },
    768: {
      spaceBetween: 10,
      slidesPerView: 3,
      slidesPerGroup: 1,
    },
    1024: {
      spaceBetween: 20,
      slidesPerView: 4,
      slidesPerGroup: 1,
    },
  },
  // breakpoints: {

  // },
  mousewheel: true,
  keyboard: true,
});

// var swiper = new Swiper(".mySwiper", {
//   cssMode: true,
//   navigation: {
//     nextEl: ".swiper-button-next",
//     prevEl: ".swiper-button-prev",
//   },
//   pagination: {
//     el: ".swiper-pagination",
//   },
//   mousewheel: true,
//   keyboard: true,
// });
