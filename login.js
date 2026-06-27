// Toggle between login and signup forms
function toggleForms() {
    const loginForm = document.querySelector('.login-form');
    const signupForm = document.querySelector('.signup-form');
    
    loginForm.classList.toggle('active');
    signupForm.classList.toggle('active');
}

// Password visibility toggle
document.addEventListener('DOMContentLoaded', function() {
    const toggleLoginPassword = document.querySelector('.toggle-password');
    const toggleSignupPassword = document.querySelector('.toggle-password-signup');
    const loginPasswordInput = document.getElementById('loginPassword');
    const signupPasswordInput = document.getElementById('signupPassword');

    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', function() {
            togglePasswordVisibility(loginPasswordInput, this);
        });
    }

    if (toggleSignupPassword) {
        toggleSignupPassword.addEventListener('click', function() {
            togglePasswordVisibility(signupPasswordInput, this);
        });
    }
});

function togglePasswordVisibility(input, icon) {
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Login Form Submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.querySelector('input[name="userType"]:checked').value;

    // Validation
    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }

    // Store login data in localStorage
    const userData = {
        email: email,
        userType: userType,
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('userLogin', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');

    // Show success and redirect
    showSuccess(`Welcome back, ${userType}!`, function() {
        if (userType === 'admin') {
            window.location.href = 'dashboard.html';
        } else if (userType === 'teacher') {
            window.location.href = 'teacher-dashboard.html';
        } else {
            window.location.href = 'student-dashboard.html';
        }
    });
});

// Signup Form Submission
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const rollNumber = document.getElementById('rollNumber').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const userType = document.querySelector('input[name="signupUserType"]:checked').value;

    // Validation
    if (!firstName || !lastName || !email || !rollNumber || !password || !confirmPassword) {
        showError('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    if (!email.includes('@')) {
        showError('Please enter a valid email address');
        return;
    }

    // Store user data in localStorage
    const userData = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        rollNumber: rollNumber,
        userType: userType,
        registrationDate: new Date().toISOString()
    };

    // Save to localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showError('Email already registered');
        return;
    }

    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('userLogin', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');

    showSuccess(`Welcome ${firstName}! Account created successfully.`, function() {
        if (userType === 'teacher') {
            window.location.href = 'teacher-dashboard.html';
        } else {
            window.location.href = 'student-dashboard.html';
        }
    });
});

// Show error message
function showError(message) {
    alert(message); // You can replace this with a better error display
}

// Show success modal
function showSuccess(message, callback) {
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalTitle = document.getElementById('modalTitle');

    modalTitle.textContent = 'Success!';
    modalMessage.textContent = message;
    modal.classList.add('show');

    setTimeout(() => {
        modal.classList.remove('show');
        if (callback) callback();
    }, 2000);
}

// Close modal
function closeModal() {
    document.getElementById('successModal').classList.remove('show');
}