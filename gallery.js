// Sample gallery data
const galleryData = [
    {
        id: 1,
        title: 'Annual Sports Day',
        category: 'sports',
        image: 'https://via.placeholder.com/300x250?text=Sports+Day',
        description: 'Students participating in various sports events',
        date: '2024-01-15'
    },
    {
        id: 2,
        title: 'Science Fair',
        category: 'academics',
        image: 'https://via.placeholder.com/300x250?text=Science+Fair',
        description: 'Students showcasing their science projects',
        date: '2024-01-20'
    },
    {
        id: 3,
        title: 'School Library',
        category: 'facilities',
        image: 'https://via.placeholder.com/300x250?text=Library',
        description: 'Modern library with vast collection of books',
        date: '2024-01-25'
    },
    {
        id: 4,
        title: 'Cultural Programme',
        category: 'events',
        image: 'https://via.placeholder.com/300x250?text=Cultural+Event',
        description: 'Students performing in annual cultural fest',
        date: '2024-02-01'
    },
    {
        id: 5,
        title: 'Computer Lab',
        category: 'facilities',
        image: 'https://via.placeholder.com/300x250?text=Computer+Lab',
        description: 'State-of-the-art computer laboratory',
        date: '2024-02-05'
    },
    {
        id: 6,
        title: 'Debate Competition',
        category: 'academics',
        image: 'https://via.placeholder.com/300x250?text=Debate',
        description: 'Inter-school debate competition',
        date: '2024-02-10'
    },
    {
        id: 7,
        title: 'Basketball Tournament',
        category: 'sports',
        image: 'https://via.placeholder.com/300x250?text=Basketball',
        description: 'Annual basketball championship',
        date: '2024-02-15'
    },
    {
        id: 8,
        title: 'Sports Ground',
        category: 'facilities',
        image: 'https://via.placeholder.com/300x250?text=Sports+Ground',
        description: 'Well-maintained outdoor sports facilities',
        date: '2024-02-20'
    },
    {
        id: 9,
        title: 'Foundation Day',
        category: 'events',
        image: 'https://via.placeholder.com/300x250?text=Foundation+Day',
        description: 'School foundation day celebration',
        date: '2024-02-25'
    }
];

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    displayGallery('all');
});

// Display gallery items
function displayGallery(category) {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    const filtered = category === 'all' 
        ? galleryData 
        : galleryData.filter(item => item.category === category);

    filtered.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay" onclick="openModal('${item.id}')">
                <i class="fas fa-search-plus"></i>
                <p>${item.title}</p>
            </div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

// Filter gallery
function filterGallery(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    displayGallery(category);
}

// Open image modal
function openModal(itemId) {
    const item = galleryData.find(x => x.id == itemId);
    if (item) {
        const modal = document.getElementById('imageModal');
        document.querySelector('.modal-image').src = item.image;
        document.getElementById('modalTitle').textContent = item.title;
        document.getElementById('modalDescription').textContent = item.description;
        document.getElementById('modalDate').textContent = 'Date: ' + new Date(item.date).toLocaleDateString();
        modal.classList.add('show');
    }
}

// Close modal
function closeModal() {
    document.getElementById('imageModal').classList.remove('show');
}

// Close modal on background click
window.onclick = function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target === modal) {
        modal.classList.remove('show');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userLogin');
    window.location.href = 'login.html';
}