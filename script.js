$(document).ready(function () {
    // Menu Mobile
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav_item');

    // Evento de Scroll
    $(window).on('scroll', function () { // Adicionado () aqui
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight(); // Corrigido o nome da variável

        // Efeito de sombra no header ao rolar
        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)'); // Corrigido fechamento do parentese
        }

        // Identificar seção ativa para destacar no menu
        let activeSectionIndex = 0;

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        });

        // Atualizar classe ativa no menu
        navItems.removeClass('active'); // Corrigido de removerClass para removeClass
        $(navItems[activeSectionIndex]).addClass('active'); // Corrigido de addCLass para addClass
    });

    // Animações com ScrollReveal
    ScrollReveal().reveal('#cta', {
        origin: 'left', 
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left', 
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonials_content', {
        origin: 'right', 
        duration: 2000,
        distance: '20%'
    });
});