const emailInput = document.querySelector('email');
const emailRule = document.querySelector('email-rule');
emailInput.addEventListener('input', () => {
    const value = emailInput.value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;
    const isValidEmail = emailRegex.test(value);
    if (isValidEmail) {
        emailRule.textContent = 'E-mail válido';}});