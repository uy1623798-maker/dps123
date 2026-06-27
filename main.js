// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const element = document.querySelector(href);
                element.scrollIntoView({
                    behavior: 'smooth'
                });
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

// Load gallery on homepage
function loadHomePageGallery() {
    const galleryData = [
        { image: 'https://via.placeholder.com/250x200?text=School+Event+1' },
        { image: 'https://via.placeholder.com/250x200?text=School+Event+2' },
        { image: 'https://via.placeholder.com/250x200?text=School+Event+3' },
        { image: 'https://via.placeholder.com/250x200?text=School+Event+4' },
        { image: 'https://via.placeholder.com/250x200?text=School+Event+5' },
        { image: 'https://via.placeholder.com/250x200?text=School+Event+6' }
    ];

    const galleryContainer = document.getElementById('galleryContainer');
    if (galleryContainer) {
        galleryContainer.innerHTML = '';
        galleryData.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="Gallery">
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            `;
            galleryContainer.appendChild(galleryItem);
        });
    }
}

// Load teachers on homepage
function loadHomePageTeachers() {
    const teachersData = [
        {
            name: 'Mr. Rajesh Kumar',
            subject: 'Mathematics',
            video: 'dQw4w9WgXcQ'
        },
        {
            name: 'Ms. Priya Sharma',
            subject: 'English',
            video: 'dQw4w9WgXcQ'
        },
        {
            name: 'Dr. Anil Verma',
            subject: 'Science',
            video: 'dQw4w9WgXcQ'
        }
    ];

    const teachersContainer = document.getElementById('teachersContainer');
    if (teachersContainer) {
        teachersContainer.innerHTML = '';
        teachersData.forEach(teacher => {
            const teacherCard = document.createElement('div');
            teacherCard.className = 'teacher-card';
            teacherCard.innerHTML = `
                <div class="teacher-video">
                    <iframe width="100%" height="200" 
                        src="https://www.youtube.com/embed/${teacher.video}" 
                        title="YouTube video player" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen>
                    </iframe>
                </div>
                <div class="teacher-info">
                    <h3>${teacher.name}</h3>
                    <p>${teacher.subject}</p>
                </div>
            `;
            teachersContainer.appendChild(teacherCard);
        });
    }
}

// Call on page load if on homepage
if (document.getElementById('galleryContainer')) {
    loadHomePageGallery();
}

if (document.getElementById('teachersContainer')) {
    loadHomePageTeachers();
}

// Check login status
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('login.html') && 
        !window.location.pathname.includes('index.html')) {
        window.location.href = 'login.html';
    }
}

// Call on page load for protected pages
if (document.body.classList.contains('protected')) {
    checkLoginStatus();
}