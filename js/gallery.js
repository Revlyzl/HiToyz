var swiper = new Swiper(".review-slider", {
    loop: true,
    spaceBetween: 20,
    centeredSlides: true,
    slidesPerView: 3,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    
    breakpoints: {
        0:{
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
            centeredSlides: false, // Disable centered slides on smaller screens
        },
        1020: {
            slidesPerView: 3,
            centeredSlides: false, // Disable centered slides on larger screens
        },
    },
  });
