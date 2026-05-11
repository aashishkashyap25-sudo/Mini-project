let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];
let currentEditId = null;

const taskModal = document.getElementById('taskModal');
const taskInput = document.getElementById('taskInput');
const modalTitle = document.getElementById('modalTitle');

// Initialize
document.addEventListener('DOMContentLoaded', renderTasks);

// UI Functions
function openModal(editId = null) {
    currentEditId = editId;
    if (editId) {
        const task = tasks.find(t => t.id === editId);
        taskInput.value = task.title;
        modalTitle.innerText = 'Edit Task';
    } else {
        taskInput.value = '';
        modalTitle.innerText = 'Add Task';
    }
    taskModal.style.display = 'flex';
}

function closeModal() {
    taskModal.style.display = 'none';
}

document.getElementById('addTaskBtn').addEventListener('click', () => openModal());
document.getElementById('cancelBtn').addEventListener('click', closeModal);
document.getElementById('saveTaskBtn').addEventListener('click', saveTask);

function saveTask() {
    const title = taskInput.value.trim();
    if (!title) return;

    if (currentEditId) {
        const task = tasks.find(t => t.id === currentEditId);
        task.title = title;
    } else {
        const newTask = {
            id: Date.now(),
            title: title,
            status: 'todo'
        };
        tasks.push(newTask);
    }

    saveToLocal();
    renderTasks();
    closeModal();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveToLocal();
    renderTasks();
}

function saveToLocal() {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const columns = ['todo', 'doing', 'done'];
    columns.forEach(col => {
        const container = document.getElementById(`${col}-tasks`);
        const countSpan = document.querySelector(`#${col} .count`);
        const colTasks = tasks.filter(t => t.status === col);
        
        container.innerHTML = '';
        countSpan.innerText = colTasks.length;

        colTasks.forEach(task => {
            const taskEl = document.createElement('div');
            taskEl.className = 'task';
            taskEl.draggable = true;
            taskEl.id = `task-${task.id}`;
            taskEl.innerHTML = `
                <div class="task-content">${task.title}</div>
                <div class="task-actions">
                    <button class="action-btn" onclick="openModal(${task.id})">Edit</button>
                    <button class="action-btn" onclick="deleteTask(${task.id})">Delete</button>
                </div>
            `;
            taskEl.addEventListener('dragstart', drag);
            container.appendChild(taskEl);
        });
    });
}

// Drag & Drop Logic
function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const taskId = parseInt(data.replace('task-', ''));
    
    // Find the target column ID
    let targetCol = ev.target;
    while (targetCol && !targetCol.classList.contains('column')) {
        targetCol = targetCol.parentElement;
    }

    if (targetCol) {
        const newStatus = targetCol.id;
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            saveToLocal();
            renderTasks();
        }
    }
}
