$(document).ready(function() {
    affixscrolltop();
    if ($('.scrollbar-macosx-confer').length) {
        jQuery('.scrollbar-macosx-confer').scrollbar({
            "scrollY": "advanced",
        })
    }
    if ($('.panel-group-other').length) {
        jQuery('.scrollbar-outer').scrollbar({
            "scrollY": "advanced",
        });
    }
    if ($('.dropdown-menu--scoll').length) {
        jQuery('.scrollbar-outer').scrollbar({
            "scrollY": "advanced",
        });
    }
    if ($('.purchase_dropdown').length) {
        $('.purchase_dropdown--items').click(function() {
            $('.dropdown-menu .purchase_dropdown--items').removeClass('active');
            $(this).addClass('active');
            var _txt = $('.purchase_dropdown--items.active').html();
            $(this).parents('.dropdown').find('button.btn span').html(_txt);
        })
    }

    $('.menu-sub .list-menu-prdt').each(function() {
        var $menuList = $(this);
        var hoverTimer = null;
        $menuList.addClass('js-hover-ready');

        $menuList.on('mouseenter', '.prdt-menu-list-cat > a.name-cat-menu', function() {
            var $cat = $(this).closest('.prdt-menu-list-cat');
            var $allCats = $menuList.children('.prdt-menu-list-cat');
            var catIndex = $allCats.index($cat);
            var targetRow = Math.floor(catIndex / 3);

            clearTimeout(hoverTimer);
            hoverTimer = setTimeout(function() {
                $allCats.each(function(idx) {
                    var row = Math.floor(idx / 3);
                    if (idx === catIndex) {
                        if ($(this).children('.list-cat-sub').length) {
                            $(this).addClass('is-open');
                        }
                    } else if (row >= targetRow) {
                        $(this).removeClass('is-open');
                    }
                });
            }, 60);
        });

        $menuList.on('mouseleave', '.prdt-menu-list-cat > a.name-cat-menu', function() {
            clearTimeout(hoverTimer);
        });

        $menuList.closest('.li-sub').on('mouseleave', function() {
            clearTimeout(hoverTimer);
            $menuList.children('.prdt-menu-list-cat').removeClass('is-open');
            $menuList.scrollTop(0);
        });
    });
});


var swiper = new Swiper('.slider-banner', {
    slidesPerView: 'auto',
    spaceBetween: 0,
    freeMode: false,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination-banner',
        dynamicBullets: true,
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next-banner',
        prevEl: '.swiper-button-prev-banner',
    },
});
var swiper2 = new Swiper('.slider-news', {
    slidesPerView: 2,
    spaceBetween: 50,
    pagination: {
        el: '.swiper-pagination-news',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next-news',
        prevEl: '.swiper-button-prev-news',
    },
    breakpoints: {
        480: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 2,
            spaceBetween: 30,
        }
    }
});
var swiper3 = new Swiper('.slider-comment', {
    slidesPerView: 3,
    spaceBetween: 50,
    pagination: {
        el: '.swiper-pagination-cmm',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next-cmm',
        prevEl: '.swiper-button-prev-cmm',
    },
    breakpoints: {
        480: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
        }
    }

});

var swiper4 = new Swiper('.slider-related', {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: '.swiper-pagination-related',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next-related',
        prevEl: '.swiper-button-prev-related',
    },
    breakpoints: {
        480: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 2,
        }
    }
});
var swiper5 = new Swiper('.slider-info-map', {
    slidesPerView: 1,
    pagination: {
        el: '.swiper-pagination-map',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next-map',
        prevEl: '.swiper-button-prev-map',
    },
});


jQuery('#link-search').click(function() {
    $("#menu-search").toggle();
});
window.addEventListener('click', function(e) {
    if ((document.getElementById('menu-search').contains(e.target)) || (document.getElementById('link-search').contains(e.target))) {
        return true
    } else {
        $("#menu-search").hide();
    }
});

jQuery(document).on('click', '.open-sub', function(e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).next(".list-cat-sub").slideToggle(200);
    $(this).toggleClass('active');
});

jQuery(document).on('click', '#menu-mobile .nav-item.has-sub > a.nav-link', function(e) {
    e.preventDefault();
    $(this).siblings('.open-sub').trigger('click');
});

jQuery('.open-menu-left').click(function() {
    $(this).next(".list-item-cat-sub").toggle();
    $(this).toggleClass('active')
});

function showModalPurchase() {
    $('#modal-reg-purchase').modal('show');
}

function affixscrolltop() {
    jQuery('.back-top').click(function() {
        $("html, body").animate({ scrollTop: 0 }, "slow");
    });
    if ($(window).scrollTop() > 70) {
        $('.back-top').stop().show();
        $('.box-head').addClass('box-head-scroll');
        $('.img-adv-right').addClass('fix-top');
        $('.btn_register').addClass('fix-top2');
    } else {
        $('.back-top').stop().hide();
        $('.box-head').removeClass('box-head-scroll');
        $('.img-adv-right').removeClass('fix-top');
        $('.btn_register').removeClass('fix-top2');
    }
    $(window).scroll(function() {
        if ($(this).scrollTop() > 70) {
            $('.back-top').stop().show();
            $('.box-head').addClass('box-head-scroll');
            $('.img-adv-right').addClass('fix-top');
            $('.btn_register').addClass('fix-top2');
        } else {
            $('.back-top').stop().hide();
            $('.box-head').removeClass('box-head-scroll');
            $('.img-adv-right').removeClass('fix-top');
            $('.btn_register').removeClass('fix-top2');
        }
    });

}