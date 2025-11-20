// Переменные для хранения данных из первой формы
let savedEmail = '';
let savedPassword = '';

// Обработчик отправки первой формы (Создать аккаунт)
document.getElementById('accountForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    
    let isValid = true;
    
    emailInput.classList.remove('error');
    phoneInput.classList.remove('error');
    emailError.style.display = 'none';
    phoneError.style.display = 'none';
    
    if (!emailInput.value || !isValidEmail(emailInput.value)) {
        emailInput.classList.add('error');
        emailError.style.display = 'block';
        isValid = false;
    }
    
    if (!phoneInput.value || phoneInput.value.length !== 11) {
        phoneInput.classList.add('error');
        phoneError.style.display = 'block';
        isValid = false;
    }
    
    if (isValid) {
        // Сохраняем данные для проверки во второй форме
        savedEmail = emailInput.value;
        savedPassword = passwordInput.value;
        
        // Скрываем первую форму и показываем вторую
        document.getElementById('registrationContainer').style.display = 'none';
        document.getElementById('loginFormContainer').style.display = 'flex';
        
        alert('Аккаунт успешно создан! Теперь вы можете войти.');
    }
});

// Обработчик отправки второй формы (Войти)
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const loginEmail = document.getElementById('loginEmail').value;
    const loginPassword = document.getElementById('loginPassword').value;
    const loginError = document.getElementById('loginError');
    
    // Сбрасываем сообщение об ошибке
    loginError.style.display = 'none';
    
    // Проверяем соответствие данных
    if (loginEmail === savedEmail && loginPassword === savedPassword) {
        alert('Успешный вход! Добро пожаловать!');
    } else {
        loginError.style.display = 'block';
    }
});

// Функция для возврата к форме регистрации
function showRegistrationForm() {
    document.getElementById('loginFormContainer').style.display = 'none';
    document.getElementById('registrationContainer').style.display = 'flex';
}

// Функция проверки email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Ограничение ввода для телефона (только цифры)
document.getElementById('phone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});