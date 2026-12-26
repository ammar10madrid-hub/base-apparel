const form = document.querySelector('form');
const input = document.getElementById('email-input');
const errorEl = document.getElementById('error');
const errorIcon = document.querySelector('.error-icon');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
        errorEl.textContent = 'Please provide a valid email';
        errorIcon.hidden = false;
        form.classList.add('invalid');
    }
    else {
        errorEl.textContent = '';
        errorIcon.hidden = true;
        form.classList.remove('invalid');
    }
    
})