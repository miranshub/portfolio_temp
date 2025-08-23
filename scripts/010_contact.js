var feedbackSwiper = new Swiper("#feedbacks-wrapper-outer", {
    direction: 'horizontal',
    loop: true,
    grabCursor: true,
    slidesPerView: 2,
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