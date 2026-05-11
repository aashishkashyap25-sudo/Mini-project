const body = document.body;
const lightBtn = document.getElementById('lightBtn');
const darkBtn = document.getElementById('darkBtn');
const colorOptions = document.querySelectorAll('.color-option');
const radiusRange = document.getElementById('radiusRange');
const resetBtn = document.getElementById('resetTheme');

// State
let theme = JSON.parse(localStorage.getItem('user-theme')) || {
    mode: 'light',
    primary: '#6366f1',
    radius: '12px'
};

function applyTheme() {
    // Mode
    if (theme.mode === 'dark') {
        body.classList.add('dark-mode');
        darkBtn.classList.add('active');
        lightBtn.classList.remove('active');
    } else {
        body.classList.remove('dark-mode');
        lightBtn.classList.add('active');
        darkBtn.classList.remove('active');
    }

    // Colors
    document.documentElement.style.setProperty('--primary', theme.primary);
    colorOptions.forEach(opt => {
        opt.classList.toggle('active', opt.dataset.color === theme.primary);
    });

    // Radius
    document.documentElement.style.setProperty('--radius', theme.radius);
    radiusRange.value = parseInt(theme.radius);

    localStorage.setItem('user-theme', JSON.stringify(theme));
}

// Event Listeners
lightBtn.addEventListener('click', () => {
    theme.mode = 'light';
    applyTheme();
});

darkBtn.addEventListener('click', () => {
    theme.mode = 'dark';
    applyTheme();
});

colorOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        theme.primary = opt.dataset.color;
        applyTheme();
    });
});

radiusRange.addEventListener('input', (e) => {
    theme.radius = e.target.value + 'px';
    applyTheme();
});

resetBtn.addEventListener('click', () => {
    theme = {
        mode: 'light',
        primary: '#6366f1',
        radius: '12px'
    };
    applyTheme();
});

// Init
applyTheme();
