document.addEventListener("DOMContentLoaded", function () {
    const enlaces = document.querySelectorAll('.menu a, .btn, .logo');

    enlaces.forEach((enlace) => {
        enlace.addEventListener('click', function (e) {
            const destino = this.getAttribute('href');

            if (destino && destino.startsWith('#')) {
                e.preventDefault();

                const seccion = document.querySelector(destino);

                if (seccion) {
                    seccion.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const elementosReveal = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.15
    });

    elementosReveal.forEach((elemento) => {
        observer.observe(elemento);
    });
});