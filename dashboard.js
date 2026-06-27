document.addEventListener('DOMContentLoaded', function() {
    // Load user data
    const userData = JSON.parse(localStorage.getItem('userLogin')) || {
        firstName: 'John',
        lastName: 'Doe'
    };

    document.getElementById('userName').textContent = userData.firstName + ' ' + userData.lastName;
    document.getElementById('welcomeName').textContent = userData.firstName;
    document.getElementById('userRoll').textContent = 'Roll: 2024001';
});

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userLogin');
    window.location.href = 'login.html';
}