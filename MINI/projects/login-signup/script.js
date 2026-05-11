const loginContainer = document.getElementById('loginForm');
const signupContainer = document.getElementById('signupForm');
const authBox = document.getElementById('authBox');
const dashboard = document.getElementById('dashboard');

// Forms
const loginForm = document.getElementById('login');
const signupForm = document.getElementById('signup');

// Local Data
let users = JSON.parse(localStorage.getItem('user-db')) || [];
let currentUser = JSON.parse(sessionStorage.getItem('logged-in-user'));

function toggleAuth() {
    loginContainer.classList.toggle('active');
    signupContainer.classList.toggle('active');
}

// Password Toggle
document.querySelectorAll('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const input = e.target.previousElementSibling;
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        e.target.textContent = type === 'password' ? '👁️' : '🔒';
    });
});

// Signup Logic
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const pass = document.getElementById('signupPass').value;

    if (users.find(u => u.email === email)) {
        alert('User with this email already exists!');
        return;
    }

    const newUser = { name, email, pass };
    users.push(newUser);
    localStorage.setItem('user-db', JSON.stringify(users));
    alert('Account created! Please login.');
    toggleAuth();
    signupForm.reset();
});

// Login Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    const user = users.find(u => u.email === email && u.pass === pass);
    if (user) {
        sessionStorage.setItem('logged-in-user', JSON.stringify(user));
        showDashboard(user);
    } else {
        alert('Invalid email or password!');
    }
});

function showDashboard(user) {
    authBox.style.display = 'none';
    dashboard.style.display = 'block';
    document.getElementById('userName').innerText = user.name;
    document.getElementById('userEmailDisplay').innerText = user.email;
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('logged-in-user');
    location.reload();
});

// Check if already logged in
if (currentUser) {
    showDashboard(currentUser);
}
