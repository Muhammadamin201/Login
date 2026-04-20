// Tab switching
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.tab-btn[data-tab="${tabName}"]`).classList.add('active');
    
    // Update panels
    document.querySelectorAll('.form-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    if (tabName === 'login') {
        document.getElementById('loginPanel').classList.add('active');
    } else if (tabName === 'register') {
        document.getElementById('registerPanel').classList.add('active');
    } else if (tabName === 'forgot') {
        document.getElementById('forgotPanel').classList.add('active');
    }
}

// Event listeners for tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
    });
});

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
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

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return re.test(email);
}

// Validate phone (Uzbekistan format)
function validatePhone(phone) {
    const re = /^\+998[0-9]{9}$/;
    return re.test(phone);
}

// Save users to localStorage
let users = JSON.parse(localStorage.getItem('app_users')) || [];

// Login Form Handler
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const loginInput = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Find user by email or username
    const user = users.find(u => 
        u.email === loginInput || u.username === loginInput
    );
    
    if (!user) {
        showToast('Foydalanuvchi topilmadi!', 'error');
        return;
    }
    
    if (user.password !== password) {
        showToast('Parol noto\'g\'ri!', 'error');
        return;
    }
    
    // Remember me
    if (document.getElementById('rememberMe').checked) {
        localStorage.setItem('remembered_user', JSON.stringify(user));
    }
    
    showToast(`Xush kelibsiz, ${user.firstName}!`, 'success');
    
    // Reset form
    e.target.reset();
    
    // Simulate redirect after 1.5 seconds
    setTimeout(() => {
        showToast('Bosh sahifaga o\'tilyapti...', 'info');
    }, 1500);
});

// Register Form Handler
document.getElementById('registerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Validations
    if (firstName.length < 2) {
        showToast('Ism kamida 2 harf bo\'lishi kerak!', 'error');
        return;
    }
    
    if (lastName.length < 2) {
        showToast('Familiya kamida 2 harf bo\'lishi kerak!', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('To\'g\'ri email manzilini kiriting!', 'error');
        return;
    }
    
    if (phone && !validatePhone(phone)) {
        showToast('Telefon raqam +998XXXXXXXXX formatida bo\'lishi kerak!', 'error');
        return;
    }
    
    if (username.length < 3) {
        showToast('Username kamida 3 belgidan iborat bo\'lishi kerak!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Parol kamida 6 belgidan iborat bo\'lishi kerak!', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('Parollar mos kelmadi!', 'error');
        return;
    }
    
    // Check if user exists
    if (users.some(u => u.email === email)) {
        showToast('Bu email allaqachon ro\'yxatdan o\'tgan!', 'error');
        return;
    }
    
    if (users.some(u => u.username === username)) {
        showToast('Bu username allaqachon band!', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        phone: phone || 'Not provided',
        username,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('app_users', JSON.stringify(users));
    
    showToast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!', 'success');
    
    // Reset form and switch to login
    e.target.reset();
    setTimeout(() => {
        switchTab('login');
        showToast('Endi tizimga kirishingiz mumkin!', 'info');
    }, 1500);
});

// Forgot Password Handler
document.getElementById('forgotForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value.trim();
    
    if (!validateEmail(email)) {
        showToast('To\'g\'ri email manzilini kiriting!', 'error');
        return;
    }
    
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showToast('Bu email bilan ro\'yxatdan o\'tgan foydalanuvchi topilmadi!', 'error');
        return;
    }
    
    // Simulate sending reset link
    showToast(`Parolni tiklash havolasi ${email} manziliga yuborildi!`, 'success');
    e.target.reset();
    
    setTimeout(() => {
        switchTab('login');
    }, 2000);
});

// Phone number formatting
document.getElementById('regPhone')?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.startsWith('998')) {
        value = '+' + value;
    } else if (value.startsWith('9')) {
        value = '+998' + value;
    } else if (!value.startsWith('+')) {
        value = '+998' + value;
    }
    
    if (value.length > 13) {
        value = value.slice(0, 13);
    }
    
    e.target.value = value;
});

// Auto-fill remembered user
window.addEventListener('load', () => {
    const remembered = localStorage.getItem('remembered_user');
    if (remembered) {
        const user = JSON.parse(remembered);
        document.getElementById('loginEmail').value = user.email;
        document.getElementById('rememberMe').checked = true;
        showToast(`${user.firstName}, xush kelibsiz!`, 'success');
    }
});

// Social login simulation
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const platform = btn.classList[1];
        showToast(`${platform.toUpperCase()} orqali kirish vaqtinchalik ishlamaydi`, 'info');
    });
});