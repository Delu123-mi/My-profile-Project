// ===== DOM ELEMENTS =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const profileImg = document.getElementById('profileImg');

// ===== FORM VALIDATION & SUBMISSION =====
contactForm.addEventListener('submit', function(event) {
    // Prevent form from actually submitting (we don't have a server)
    event.preventDefault();
    
    // Clear previous messages
    clearErrors();
    formMessage.style.display = 'none';
    
    // Get form values
    const name = document.getElementById('visitorName').value.trim();
    const email = document.getElementById('visitorEmail').value.trim();
    const message = document.getElementById('visitorMessage').value.trim();
    
    // Validation flags
    let isValid = true;
    
    // Validate Name
    if (name === '') {
        showError('nameError', 'Please enter your name');
        isValid = false;
    } else if (name.length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate Email
    if (email === '') {
        showError('emailError', 'Please enter your email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate Message
    if (message === '') {
        showError('messageError', 'Please enter a message');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
        showSuccessMessage();
        // In a real application, you would send data to a server here
    }
});

// ===== HELPER FUNCTIONS =====

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

// Clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show success message
function showSuccessMessage() {
    formMessage.textContent = 'Thank you! Your message has been sent successfully.';
    formMessage.className = 'message-area success';
    formMessage.style.display = 'block';
    
    // Clear form after 3 seconds
    setTimeout(() => {
        contactForm.reset();
        formMessage.style.display = 'none';
    }, 3000);
}

// ===== IMAGE INTERACTIVITY (BONUS) =====
profileImg.addEventListener('click', function() {
    alert('Profile image clicked! In a real project, this could open a larger view.');
});

profileImg.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.3s';
});

profileImg.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// ===== NAME INTERACTIVITY (BONUS) =====
const myName = document.getElementById('myName');
myName.addEventListener('click', function() {
    const colors = ['#4a6fa5', '#e74c3c', '#2ecc71', '#9b59b6', '#e67e22'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    this.style.color = randomColor;
});

// ===== CURRENT YEAR FOR FOOTER =====
// This is already in the internal script, but here's the external version too
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ===== CONSOLE GREETING =====
console.log('Personal Profile Page Loaded Successfully!');
console.log('Welcome to my profile page!');