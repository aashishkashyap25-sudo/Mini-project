let passwords = JSON.parse(localStorage.getItem('pass-vault')) || [];

const passForm = document.getElementById('passForm');
const passList = document.getElementById('passList');
const searchInput = document.getElementById('searchInput');
const togglePass = document.getElementById('togglePass');
const passInput = document.getElementById('password');

// Toggle visibility of entry input
togglePass.addEventListener('click', () => {
    const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passInput.setAttribute('type', type);
    togglePass.textContent = type === 'password' ? '👁️' : '🔒';
});

function saveEntry(e) {
    e.preventDefault();
    const site = document.getElementById('site').value;
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    const entry = {
        id: Date.now(),
        site,
        user,
        pass,
        show: false
    };

    passwords.push(entry);
    localStorage.setItem('pass-vault', JSON.stringify(passwords));
    renderPasswords();
    passForm.reset();
}

function deleteEntry(id) {
    if (confirm('Delete this entry?')) {
        passwords = passwords.filter(p => p.id !== id);
        localStorage.setItem('pass-vault', JSON.stringify(passwords));
        renderPasswords();
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
}

function toggleVisibility(id) {
    const p = passwords.find(item => item.id === id);
    if (p) {
        p.show = !p.show;
        renderPasswords();
    }
}

function renderPasswords(filter = '') {
    passList.innerHTML = '';
    const filtered = passwords.filter(p => 
        p.site.toLowerCase().includes(filter.toLowerCase()) || 
        p.user.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(p => {
        const item = document.createElement('div');
        item.className = 'pass-item';
        item.innerHTML = `
            <div class="pass-info">
                <h4>${p.site}</h4>
                <p>${p.user}</p>
                <p class="${p.show ? '' : 'hidden-pass'}">${p.show ? p.pass : '••••••••'}</p>
            </div>
            <div class="pass-actions">
                <button class="action-btn" onclick="toggleVisibility(${p.id})">${p.show ? '🙈' : '👁️'}</button>
                <button class="action-btn" onclick="copyToClipboard('${p.pass}')">📋</button>
                <button class="action-btn delete" onclick="deleteEntry(${p.id})">🗑️</button>
            </div>
        `;
        passList.appendChild(item);
    });
}

passForm.addEventListener('submit', saveEntry);
searchInput.addEventListener('input', (e) => renderPasswords(e.target.value));

renderPasswords();
