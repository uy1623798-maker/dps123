// Sample teachers data
const teachersData = [
    {
        id: 1,
        name: 'Mr. Rajesh Kumar',
        subject: 'mathematics',
        title: 'Introduction to Algebra',
        description: 'Learn the basics of algebra with practical examples',
        videoId: 'dQw4w9WgXcQ',
        views: '2.5K',
        rating: 4.8,
        reviews: 245
    },
    {
        id: 2,
        name: 'Ms. Priya Sharma',
        subject: 'english',
        title: 'English Literature - Shakespeare',
        description: 'Explore the works of William Shakespeare',
        videoId: 'dQw4w9WgXcQ',
        views: '1.8K',
        rating: 4.9,
        reviews: 198
    },
    {
        id: 3,
        name: 'Dr. Anil Verma',
        subject: 'science',
        title: 'Physics - Motion and Forces',
        description: 'Understanding motion, velocity, and forces in physics',
        videoId: 'dQw4w9WgXcQ',
        views: '3.2K',
        rating: 4.7,
        reviews: 312
    },
    {
        id: 4,
        name: 'Mr. Sanjay Singh',
        subject: 'history',
        title: 'Indian Independence Movement',
        description: 'Journey through India\'s struggle for independence',
        videoId: 'dQw4w9WgXcQ',
        views: '2.1K',
        rating: 4.8,
        reviews: 267
    },
    {
        id: 5,
        name: 'Ms. Neha Patel',
        subject: 'geography',
        title: 'World Geography - Continents',
        description: 'Discover the wonders of our planet\'s continents',
        videoId: 'dQw4w9WgXcQ',
        views: '1.5K',
        rating: 4.6,
        reviews: 156
    },
    {
        id: 6,
        name: 'Mr. Vikram Gupta',
        subject: 'mathematics',
        title: 'Geometry - Angles and Shapes',
        description: 'Master geometric concepts and problem-solving',
        videoId: 'dQw4w9WgXcQ',
        views: '2.8K',
        rating: 4.9,
        reviews: 289
    }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayTeachers(teachersData);
});

// Display teachers
function displayTeachers(teachers) {
    const grid = document.getElementById('teachersGrid');
    grid.innerHTML = '';

    if (teachers.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">No teachers found</p>';
        return;
    }

    teachers.forEach((teacher, index) => {
        const teacherCard = document.createElement('div');
        teacherCard.className = 'teacher-card';
        teacherCard.style.animationDelay = (index * 0.1) + 's';
        teacherCard.innerHTML = `
            <div class="teacher-video-container">
                <iframe width="100%" height="100%" 
                    src="https://www.youtube.com/embed/${teacher.videoId}" 
                    title="${teacher.title}"
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
                <div class="video-overlay">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="teacher-info">
                <div class="teacher-name">${teacher.name}</div>
                <div class="teacher-subject">${teacher.subject.charAt(0).toUpperCase() + teacher.subject.slice(1)}</div>
                <div class="teacher-description">${teacher.title}</div>
                <p style="font-size: 0.9rem; color: #666; margin-bottom: 0.8rem;">${teacher.description}</p>
                <div class="teacher-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(teacher.rating))}
                    <span class="rating-value">${teacher.rating} (${teacher.reviews} reviews)</span>
                </div>
                <div class="teacher-stats">
                    <div class="stat">
                        <span class="stat-value">${teacher.views}</span>
                        <span class="stat-label">Views</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${teacher.reviews}</span>
                        <span class="stat-label">Reviews</span>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(teacherCard);
    });
}

// Filter teachers by subject
function filterTeachers() {
    const subject = document.getElementById('subjectFilter').value;
    const search = document.getElementById('searchInput').value.toLowerCase();

    let filtered = teachersData;

    if (subject) {
        filtered = filtered.filter(t => t.subject === subject);
    }

    if (search) {
        filtered = filtered.filter(t => 
            t.name.toLowerCase().includes(search) ||
            t.title.toLowerCase().includes(search) ||
            t.subject.toLowerCase().includes(search)
        );
    }

    displayTeachers(filtered);
}

// Search teachers
function searchTeachers() {
    filterTeachers();
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}