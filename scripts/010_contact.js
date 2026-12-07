var feedbackSwiper = new Swiper("#feedbacks-wrapper-outer", {
    direction: 'horizontal',
    loop: true,
    grabCursor: true,
    slidesPerView: 2,
    breakpoints: {
        // when window width is <= 600px
        1024: {
            slidesPerView: 1,
            spaceBetween: 16,
        },
        1280: {
            slidesPerView: 2,
            spaceBetween: 32,
        }
    },
    slidesPerGroup: 1,
    spaceBetween: 32,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },
    //   slidesPerView: 2,
    //   grid: {
    //     rows: 2,
    //   }
});