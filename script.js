const header = document.getElementById('header');
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-links a');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

// HEADER BACKGROUND + ACTIVE SECTION
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// TOGGLE MOBILE MENU
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// CLOSE MENU WHEN LINK CLICKED
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        burger.classList.remove('active');
    });
});



/* ================= HERO SLIDER ================= */

const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
let directionForward = true;

function changeSlide() {
    slides[currentSlide].classList.remove("active");

    if (directionForward) {
        currentSlide++;
        if (currentSlide === slides.length - 1) {
            directionForward = false;
        }
    } else {
        currentSlide--;
        if (currentSlide === 0) {
            directionForward = true;
        }
    }

    slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 4000);



/* =========================
   GALLERY LIGHTBOX
========================= */

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentIndex = 0;
const galleryData = [];

galleryItems.forEach((item, index) => {
    const imageSrc = item.getAttribute('href');
    const imageAlt = item.querySelector('img')?.getAttribute('alt') || '';
    const caption = item.getAttribute('data-caption') || imageAlt;

    galleryData.push({
        src: imageSrc,
        alt: imageAlt,
        caption: caption
    });

    item.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.classList.add('lightbox-open');
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.classList.remove('lightbox-open');
}

function updateLightbox() {
    lightboxImage.src = galleryData[currentIndex].src;
    lightboxImage.alt = galleryData[currentIndex].alt;
    lightboxCaption.textContent = galleryData[currentIndex].caption;
}

function showNextImage() {
    currentIndex = (currentIndex + 1) % galleryData.length;
    updateLightbox();
}

function showPrevImage() {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    updateLightbox();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPrevImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeLightbox();
    }

    if (e.key === 'ArrowRight') {
        showNextImage();
    }

    if (e.key === 'ArrowLeft') {
        showPrevImage();
    }
});

/* =========================
   TOUCH SWIPE FOR MOBILE
========================= */

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;

    if (swipeDistance < -50) {
        showNextImage();
    }

    if (swipeDistance > 50) {
        showPrevImage();
    }
}


/* =========================
   BOOKING CALENDAR
========================= */

const calendarMonth = document.getElementById('calendarMonth');
const calendarDays = document.getElementById('calendarDays');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');

const checkinText = document.getElementById('checkinText');
const checkoutText = document.getElementById('checkoutText');
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

const today = new Date();
today.setHours(0, 0, 0, 0);

let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let startDate = null;
let endDate = null;

const monthNames = [
    'Януари', 'Февруари', 'Март', 'Април', 'Май', 'Юни',
    'Юли', 'Август', 'Септември', 'Октомври', 'Ноември', 'Декември'
];

function formatDateBG(date) {
    return date.toLocaleDateString('bg-BG', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function isSameDate(date1, date2) {
    return date1 && date2 &&
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate();
}

function isDateInRange(date, start, end) {
    return start && end && date > start && date < end;
}

function updateSelectedDates() {
    checkinText.textContent = startDate ? formatDateBG(startDate) : 'Не е избрана дата';
    checkoutText.textContent = endDate ? formatDateBG(endDate) : 'Не е избрана дата';

    checkinInput.value = startDate ? formatDateBG(startDate) : '';
    checkoutInput.value = endDate ? formatDateBG(endDate) : '';
}

function handleDateClick(clickedDate) {
    if (!startDate || (startDate && endDate)) {
        startDate = clickedDate;
        endDate = null;
    } else if (clickedDate < startDate) {
        startDate = clickedDate;
    } else if (clickedDate.getTime() === startDate.getTime()) {
        endDate = null;
    } else {
        endDate = clickedDate;
    }

    updateSelectedDates();
    renderCalendar();
}

function renderCalendar() {
    calendarDays.innerHTML = '';

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    calendarMonth.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let startWeekday = firstDay.getDay();
    startWeekday = startWeekday === 0 ? 6 : startWeekday - 1;

    for (let i = 0; i < startWeekday; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.classList.add('calendar-day', 'empty');
        calendarDays.appendChild(emptyCell);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
        const date = new Date(year, month, day);
        date.setHours(0, 0, 0, 0);

        const dayCell = document.createElement('div');
        dayCell.classList.add('calendar-day');
        dayCell.textContent = day;

        if (date < today) {
            dayCell.classList.add('disabled');
        } else {
            dayCell.addEventListener('click', () => handleDateClick(date));
        }

        if (startDate && isSameDate(date, startDate)) {
            dayCell.classList.add('selected-start');
        }

        if (endDate && isSameDate(date, endDate)) {
            dayCell.classList.add('selected-end');
        }

        if (isDateInRange(date, startDate, endDate)) {
            dayCell.classList.add('in-range');
        }

        calendarDays.appendChild(dayCell);
    }
}

prevMonthBtn.addEventListener('click', () => {
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);

    const currentRealMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (prevMonth >= currentRealMonth) {
        currentMonth = prevMonth;
        renderCalendar();
    }
});

nextMonthBtn.addEventListener('click', () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    renderCalendar();
});

renderCalendar();
updateSelectedDates();

/* =========================
   BOOKING FORM DEMO SUBMIT
========================= */

const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!checkinInput.value || !checkoutInput.value) {
        alert('Моля, изберете начална и крайна дата от календара.');
        return;
    }

    alert('Запитването е подготвено успешно. Следващата стъпка е да го свържем с имейл, Formspree или backend.');
});



/* =========================
   SCROLL TO TOP BUTTON
========================= */

const scrollTopBtn = document.getElementById('scrollTopBtn');
const heroSection = document.getElementById('home');

function toggleScrollTopButton() {
    if (!scrollTopBtn || !heroSection) return;

    const heroHeight = heroSection.offsetHeight * 0.75;

    if (window.scrollY > heroHeight) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

window.addEventListener('scroll', toggleScrollTopButton);

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* =========================
   SCROLL REVEAL
========================= */

function applyRevealClasses() {
    const revealSelectors = [
        '.villas-header',
        '.villas-item',
        '.villas-collage .collage-item',
        '.villas-info',
        '.amenities-header',
        '.amenities-card',
        '.amenities-highlight',
        '.feature-box',
        '.gallery-header',
        '.gallery-item',
        '.pricing-header',
        '.price-card',
        '.location-header',
        '.location-map-card',
        '.location-contact-card',
        '.nearby-card',
        '.booking-header',
        '.booking-calendar-card',
        '.booking-form-card',
        '.footer-brand',
        '.footer-links',
        '.footer-contact'
    ];

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            if (el.classList.contains('reveal')) return;

            el.classList.add('reveal');

            if (
                el.matches('.villas-header, .amenities-header, .gallery-header, .pricing-header, .location-header, .booking-header, .footer-brand')
            ) {
                el.classList.add('reveal-up');
            } else {
                const mod = index % 4;

                if (mod === 0) el.classList.add('reveal-left');
                else if (mod === 1) el.classList.add('reveal-right');
                else if (mod === 2) el.classList.add('reveal-up');
                else el.classList.add('reveal-down');
            }

            el.classList.add(`delay-${(index % 5) + 1}`);
        });
    });
}

function initRevealObserver() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

window.addEventListener('load', () => {
    applyRevealClasses();
    initRevealObserver();

    if (typeof toggleScrollTopButton === 'function') {
        toggleScrollTopButton();
    }
});

/* =========================
   SITE LOADER
========================= */

window.addEventListener('load', () => {
    const loader = document.getElementById('siteLoader');

    if (!loader) return;

    setTimeout(() => {
        loader.classList.add('hide');
    }, 700);

    setTimeout(() => {
        loader.style.display = 'none';
    }, 1500);
});