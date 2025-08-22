let projDescBtns = document.querySelectorAll('.proj-desc-btn');
projDescBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        let projDesc = btn.closest('.project').querySelector('.proj-desc');
        projDesc.classList.toggle('proj-desc-full');
        if (projDesc.classList.contains('proj-desc-full')) {
            btn.textContent = 'Show Less';
        } else {
            btn.textContent = 'Show More';
        }
    });
});


let projDemSwiper = new Swiper('.proj-d-swiper', {
    direction: 'horizontal',
    loop: true,
    grabCursor: true,
    // rewind: true,
    slidesPerView: 1,
    slidesPerGroup: 1,
    // spaceBetween: 20,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    }
});
