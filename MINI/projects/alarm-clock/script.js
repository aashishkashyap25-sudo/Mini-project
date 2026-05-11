let alarms = JSON.parse(localStorage.getItem('alarms')) || [];
const alarmSound = document.getElementById('alarmSound');
const overlay = document.getElementById('alarmOverlay');

// Update Clock
function updateClock() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: '2-digit' });
    
    document.getElementById('currentTime').innerText = timeStr;
    document.getElementById('currentDate').innerText = dateStr;

    // Check Alarms
    const currentHHMM = timeStr.substring(0, 5);
    alarms.forEach(alarm => {
        if (alarm.time === currentHHMM && !alarm.triggered) {
            triggerAlarm(alarm);
        }
    });
}

function triggerAlarm(alarm) {
    alarm.triggered = true;
    alarmSound.play();
    overlay.style.display = 'flex';
    document.getElementById('alarmMsg').innerText = `Alarm for ${alarm.time}`;
}

function stopAlarm() {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    overlay.style.display = 'none';
    
    // Reset triggered status after a minute
    setTimeout(() => {
        alarms.forEach(a => a.triggered = false);
    }, 61000);
}

function addAlarm() {
    const time = document.getElementById('alarmTime').value;
    if (!time) return;

    if (alarms.find(a => a.time === time)) {
        alert("Alarm already set for this time!");
        return;
    }

    alarms.push({ time, triggered: false });
    saveAlarms();
    renderAlarms();
}

function deleteAlarm(time) {
    alarms = alarms.filter(a => a.time !== time);
    saveAlarms();
    renderAlarms();
}

function saveAlarms() {
    localStorage.setItem('alarms', JSON.stringify(alarms));
}

function renderAlarms() {
    const list = document.getElementById('alarmsList');
    list.innerHTML = '';
    
    alarms.sort((a,b) => a.time.localeCompare(b.time)).forEach(alarm => {
        const item = document.createElement('div');
        item.className = 'alarm-item';
        item.innerHTML = `
            <span>${alarm.time}</span>
            <button class="delete-btn" onclick="deleteAlarm('${alarm.time}')">Delete</button>
        `;
        list.appendChild(item);
    });
}

document.getElementById('setAlarmBtn').addEventListener('click', addAlarm);
document.getElementById('stopAlarmBtn').addEventListener('click', stopAlarm);

setInterval(updateClock, 1000);
updateClock();
renderAlarms();
