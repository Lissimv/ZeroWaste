document.addEventListener('DOMContentLoaded', () => {
    // --- Carrusel de la sección Hero ---
    const carousel = document.querySelector('.carousel-inner');
    const indicators = document.querySelectorAll('.indicator');
    const items = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;

    function showSlide(index) {
        items.forEach((item, i) => {
            item.classList.remove('active');
            indicators[i].classList.remove('active');
            if (i === index) {
                item.classList.add('active');
                indicators[i].classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % items.length;
        showSlide(currentIndex);
    }

    // Cambia de imagen cada 5 segundos
    setInterval(nextSlide, 5000);

    // Maneja los clics en los indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentIndex = index;
            showSlide(currentIndex);
        });
    });

    // --- Animación de los números de las estadísticas ---
    const figures = document.querySelectorAll('.figure-number');

    const animateNumber = (element) => {
        const target = +element.getAttribute('data-target');
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);

        let current = 0;
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            if (element.id === 'figure1') {
                // Formato "1.300 M" para el primer número
                const millionValue = Math.floor(current / 1000000);
                element.textContent = millionValue.toLocaleString('es-ES') + ' M';
            } else if (element.id === 'figure2') {
                // Formato "4°" para el segundo número
                element.textContent = Math.floor(current) + '°';
            } else {
                // Formato con separador de miles para el resto
                element.textContent = Math.floor(current).toLocaleString('es-ES');
            }
        }, 16);
    };

    const isVisible = (element) => {
        const rect = element.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const isPartiallyVisible = rect.top < viewportHeight && rect.bottom > 0;
        return isPartiallyVisible;
    };

    const startAnimationsOnScroll = () => {
        figures.forEach(figure => {
            if (isVisible(figure) && !figure.hasAttribute('data-animated')) {
                animateNumber(figure);
                figure.setAttribute('data-animated', 'true');
            }
        });
    };

    window.addEventListener('scroll', startAnimationsOnScroll);
    startAnimationsOnScroll();

    // --- Menú móvil ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // --- Animación de secciones al hacer scroll (Fade-in) y resaltar menú ---
    const fadeInElements = document.querySelectorAll('.fade-in');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links li a');

    const highlightMenu = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Ajustar el offset para que el resaltado sea más preciso
            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    };

    const checkFadeIn = () => {
        fadeInElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', () => {
        checkFadeIn();
        highlightMenu();
    });
    
    checkFadeIn(); // Activa la animación si la sección ya es visible al cargar
    highlightMenu(); // Activa el resaltado del menú al cargar

    // --- Cursor personalizado ---
    const customCursor = document.querySelector('.custom-cursor');
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });
});