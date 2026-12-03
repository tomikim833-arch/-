// ==========================================
// METU MiniMarket — Регистрация и вход (css/js/auth.js)
// ==========================================

function getUsers() {
    return JSON.parse(localStorage.getItem('minimarket_users')) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('minimarket_current_user')) || null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('minimarket_current_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('minimarket_current_user');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Обработка формы регистрации (register.html)
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('regFullName').value.trim();
            const email = document.getElementById('regEmail').value.trim().toLowerCase();
            const major = document.getElementById('regMajor').value;
            const course = document.getElementById('regCourse').value;
            const password = document.getElementById('regPassword').value;

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const passError = document.getElementById('passError');

            if (nameError) nameError.textContent = '';
            if (emailError) emailError.textContent = '';
            if (passError) passError.textContent = '';

            let isValid = true;

            if (!fullName) {
                if (nameError) nameError.textContent = 'Аты-жөніңізді жазыңыз!';
                isValid = false;
            }

            if (!email.endsWith('@metu.edu.kz')) {
                if (emailError) emailError.textContent = 'Тек @metu.edu.kz поштасын енгізіңіз!';
                isValid = false;
            }

            if (password.length < 6) {
                if (passError) passError.textContent = 'Құпия сөз кемінде 6 таңба болуы керек!';
                isValid = false;
            }

            const users = getUsers();
            if (users.some(u => u.email === email)) {
                if (emailError) emailError.textContent = 'Бұл пошта бұрын тіркелген!';
                isValid = false;
            }

            if (!isValid) return;

            const newUser = {
                id: Date.now(),
                fullName,
                email,
                major,
                course,
                password,
                coins: 250
            };

            users.push(newUser);
            localStorage.setItem('minimarket_users', JSON.stringify(users));
            setCurrentUser(newUser);

            alert('🎉 Тіркелу сәтті өтті! +250 Coins берілді');
            window.location.href = 'profile.html';
        });
    }

    // 2. Обработка формы входа (register.html -> вкладка Кіру)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim().toLowerCase();
            const password = document.getElementById('loginPassword').value;
            const loginError = document.getElementById('loginError');

            if (loginError) loginError.textContent = '';

            const users = getUsers();
            const foundUser = users.find(u => u.email === email && u.password === password);

            if (!foundUser) {
                if (loginError) loginError.textContent = 'Пошта немесе құпия сөз қате!';
                return;
            }

            setCurrentUser(foundUser);
            alert(`Қош келдіңіз, ${foundUser.fullName}!`);
            window.location.href = 'profile.html';
        });
    }

    // 3. Подстановка данных в профиль (profile.html)
    const currentUser = getCurrentUser();
    const profileNameEl = document.getElementById('profileName');

    if (profileNameEl) {
        if (!currentUser) {
            window.location.href = 'register.html';
        } else {
            profileNameEl.textContent = currentUser.fullName;

            const profileMeta = document.getElementById('profileMeta');
            const profileEmail = document.getElementById('profileEmail');
            const profileCoins = document.getElementById('profileCoins');

            if (profileMeta) profileMeta.textContent = `${currentUser.major} мамандығы, ${currentUser.course} • METU`;
            if (profileEmail) profileEmail.textContent = `✓ ${currentUser.email} арқылы расталған`;
            if (profileCoins) profileCoins.textContent = `${currentUser.coins.toLocaleString()} Coins`;
        }
    }

    // 4. Выход из аккаунта (кнопка Шығу в profile.html)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            setCurrentUser(null);
            window.location.href = 'register.html';
        });
    }
});
