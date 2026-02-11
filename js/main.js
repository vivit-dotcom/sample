$(function () {

    $(".hambargar").on("click", function () {

        ($("#header").toggleClass("open"));
    });

    $(".mask").on("click", function () {

        $("#header").toggleClass("open");

    });

    $("#navi a").on("click", function () {

        $("#header").toggleClass("open");
    });

    $('a[href^="#"]').click(function () {
        let href = $(this).attr("href");
        let target = $(href == "#" || href == "" ? "html" : href);
        let position = target.offset().top;
        $("html, body").animate({ scrollTop: position }, 600, "swing");
        return false;
    });


    $(function () {
        $(".reason-site").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            autoplay: true,
            arrows: true,
            prevArrow: '<button class="arrow-common arrow-prev"></button>',
            nextArrow: '<button class="arrow-common arrow-next"></button>',
        });
    });


    /* $(function () {
         $(".reason-wrapper2").slick({
             slidesToShow: 3,
             asNavFor: ".reason-wrapper",
             focusOnSelect: true,
             dots: true,
         });
     });*/


    $(function () {
        $(".slick-area").slick({
            arrows: true,
            centerMode: true,
            centerPadding: "0px",
            slidesToShow: 3,
            autoplay: true,
            pauseOnFocus: true,
            pauseOnHover: true,
            autoplaySpeed: 3000,
            adaptiveHeight: true,
            dots: true,
            prevArrow: '<button class="arrow-common arrow-prev"></button>',
            nextArrow: '<button class="arrow-common arrow-next"></button>',
        });

        let isPlaying = true;

        $('.slick-area img').on('click', function () {
            const imgSrc = $(this).attr('src');

            $('.slick-area').slick('slickPause');
            isPlaying = false;

            $('#img-modal .modal-img').attr('src', imgSrc);
            $('#img-modal').fadeIn();

            $('body').addClass('modal-open');
        });

        $('.modal-bg, .modal-img').on('click', function () {
            $('#img-modal').fadeOut();

            $('body').removeClass('modal-open');
        });


    });


    $(window).scroll(function () {

        $(".balloon").each(function () {
            var scroll = $(window).scrollTop();

            var target = $(this).offset().top;

            var windowHeight = $(window).height();

            if (scroll > target - windowHeight + $(this).outerHeight()) {
                $(this).addClass("interview-balloon");
            }
        });
    });



    $(function () {
        $(".photo-gallery").slick({
            infinite: true,
            autoplay: true,
            autoplaySpeed: 0,
            speed: 5000,
            cssEase: 'linear',
            slidesToShow: 6,
            slidesToScroll: 1,
            arrows: false,
            dots: false,
            pauseOnHover: false,
            pauseOnFocus: false,

            responsive: [
                {
                    breakpoint: 820,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 430,
                    settings: {
                        slidesToShow: 3
                    }
                }
            ]
        });
    });
});