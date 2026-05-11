let habits = JSON.parse(localStorage.getItem('habits')) || [];

const habitInput = document.getElementById('habitInput');
const addHabitBtn = document.getElementById('addHabitBtn');
const habitList = document.getElementById('habitList');

function addHabit() {
    const text = habitInput.value.trim();
    if (!text) return;

    const habit = {
        id: Date.now(),
        name: text,
        streak: 0,
        lastDone: null // Date string
    };

    habits.push(habit);
    habitInput.value = '';
    saveAndRender();
}

function toggleHabit(id) {
    const habit = habits.find(h => h.id === id);
    const today = new Date().toDateString();

    if (habit.lastDone === today) {
        // Already done today, maybe undo? 
        // For simplicity, let's just keep it done.
        return;
    }

    // Check if it was done yesterday to increment streak
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (habit.lastDone === yesterdayStr) {
        habit.streak++;
    } else {
        habit.streak = 1;
    }

    habit.lastDone = today;
    saveAndRender();
}

function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('habits', JSON.stringify(habits));
    render();
}

function render() {
    habitList.innerHTML = '';
    const today = new Date().toDateString();

    habits.forEach(h => {
        const isDoneToday = h.lastDone === today;
        const div = document.createElement('div');
        div.className = 'habit-item';
        div.innerHTML = `
            <div class="habit-info">
                <h3>${h.name}</h3>
                <p class="streak">Streak: <span>${h.streak} days</span> 🔥</p>
            </div>
            <div class="habit-actions">
                <button class="check-btn ${isDoneToday ? 'done' : ''}" onclick="toggleHabit(${h.id})"></button>
                <button class="delete-btn" onclick="deleteHabit(${h.id})">&times;</button>
            </div>
        `;
        habitList.appendChild(div);
    });
}

addHabitBtn.addEventListener('click', addHabit);
habitInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addHabit(); });

render();
