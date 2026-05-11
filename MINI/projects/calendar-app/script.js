let nav = 0;
let clicked = null;
let events = JSON.parse(localStorage.getItem('events')) || [];

const daysContainer = document.getElementById('daysContainer');
const monthDisplay = document.getElementById('monthDisplay');
const noteModal = document.getElementById('noteModal');
const noteInput = document.getElementById('noteInput');

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function load() {
    const dt = new Date();

    if (nav !== 0) {
        dt.setMonth(new Date().getMonth() + nav);
    }

    const day = dt.getDate();
    const month = dt.getMonth();
    const year = dt.getFullYear();

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const dateString = firstDayOfMonth.toLocaleDateString('en-us', {
        weekday: 'long',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
    });
    const paddingDays = weekdays.indexOf(dateString.split(', ')[0]);

    monthDisplay.innerText = `${dt.toLocaleDateString('en-us', { month: 'long' })} ${year}`;

    daysContainer.innerHTML = '';

    for(let i = 1; i <= paddingDays + daysInMonth; i++) {
        const daySquare = document.createElement('div');
        daySquare.classList.add('day');

        const dayString = `${month + 1}/${i - paddingDays}/${year}`;

        if (i > paddingDays) {
            daySquare.innerText = i - paddingDays;
            const eventForDay = events.find(e => e.date === dayString);

            if (i - paddingDays === day && nav === 0) {
                daySquare.classList.add('today');
            }

            if (eventForDay) {
                daySquare.classList.add('has-note');
            }

            daySquare.addEventListener('click', () => openModal(dayString));
        } else {
            daySquare.classList.add('padding');
        }

        daysContainer.appendChild(daySquare);
    }
}

function openModal(date) {
    clicked = date;
    const eventForDay = events.find(e => e.date === clicked);

    if (eventForDay) {
        noteInput.value = eventForDay.title;
    } else {
        noteInput.value = '';
    }

    document.getElementById('selectedDateText').innerText = date;
    noteModal.style.display = 'flex';
}

function saveNote() {
    if (noteInput.value) {
        const existingIndex = events.findIndex(e => e.date === clicked);
        if (existingIndex > -1) {
            events[existingIndex].title = noteInput.value;
        } else {
            events.push({
                date: clicked,
                title: noteInput.value,
            });
        }
    } else {
        events = events.filter(e => e.date !== clicked);
    }

    localStorage.setItem('events', JSON.stringify(events));
    closeModal();
    load();
}

function closeModal() {
    noteModal.style.display = 'none';
    clicked = null;
    load();
}

document.getElementById('nextMonth').addEventListener('click', () => {
    nav++;
    load();
});

document.getElementById('prevMonth').addEventListener('click', () => {
    nav--;
    load();
});

document.getElementById('saveNote').addEventListener('click', saveNote);
document.getElementById('closeModal').addEventListener('click', closeModal);

load();
