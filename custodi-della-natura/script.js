/**
 * Logica JavaScript/jQuery per "Custodi della Natura"
 * Creato per la supervisione del Prof. Daniele Segreto
 */

$(document).ready(function() {
    
    // Smooth scrolling per i link della navbar
    $('a.nav-link, a.btn').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800);
        }
    });

    // Effetto comparsa (FadeIn) delle sezioni durante lo scroll
    $(window).scroll(function() {
        $('.py-5').each(function() {
            var bottom_of_object = $(this).offset().top + $(this).outerHeight() / 3;
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            
            if (bottom_of_window > bottom_of_object) {
                $(this).animate({'opacity':'1'}, 1000);
            }
        });
    });

    // Console log di benvenuto professionale
    console.log("Sistema 'Custodi della Natura' inizializzato con successo.");
    console.log("Supervisione tecnica: Professor Daniele Segreto.");
});