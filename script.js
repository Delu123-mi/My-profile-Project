
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const profileImg = document.getElementById('profileImg');


contactForm.addEventListener('submit', function(event) {
   
    event.preventDefault();
    
    
    clearErrors();
    formMessage.style.display = 'none';
    
  
    const name = document.getElementById('visitorName').value.trim();
    const email = document.getElementById('visitorEmail').value.trim();
    const message = document.getElementById('visitorMessage').value.trim();
    
   
    let isValid = true;
    
    if (name === '') {
        showError('nameError', 'Please enter your name');
        isValid = false;
    } else if (name.length < 2) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    if (email === '') {
        showError('emailError', 'Please enter your email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    
    if (message === '') {
        showError('messageError', 'Please enter a message');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
   
    if (isValid) {
        showSuccessMessage();
        
    }
});


function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}


function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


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


profileImg.addEventListener('click', function() {
    alert('Hello,It is Hermela.😊');
});

profileImg.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.3s';
});

profileImg.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});


const myName = document.getElementById('myName');
myName.addEventListener('click', function() {
    const colors = ['#4a6fa5', '#e74c3c', '#2ecc71', '#9b59b6', '#e67e22'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    this.style.color = randomColor;
});


document.getElementById('currentYear').textContent = new Date().getFullYear();


console.log('Personal Profile Page Loaded Successfully!');
console.log('Welcome to my profile page!');