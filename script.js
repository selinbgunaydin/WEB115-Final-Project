/* Project: TaskFlow Interactive Task Manager
Client: TaskFlow Solutions
Developer: Selin Gunaydin
Date: April 28, 2026
*/

let tasks = [];

const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const importantCheck = document.getElementById('importantCheck');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskDisplay = document.getElementById('taskmanager');

// ADD TASK
addTaskBtn.addEventListener('click', () => {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Task cannot be empty!");
        return;
    }

    const task = {
        id: Date.now(),
        name: name,
        priority: prioritySelect.value,
        isImportant: importantCheck.checked,
        isCompleted: false,
        date: new Date().toLocaleString()
    };

    tasks.push(task);
    logTasks();
    renderTasks();

    // reset
    taskInput.value = "";
    importantCheck.checked = false;
});

// DELETE FUNCTION
window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    logTasks();
    renderTasks();
};

// TOGGLE COMPLETE FUNCTION
window.toggleComplete = function(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.isCompleted = !task.isCompleted;
        logTasks();
        renderTasks();
    }
};

// EDIT TASK FUNCTION
window.editTask = function(id) {
    const task = tasks.find(t => t.id === id);
    const newName = prompt("Edit task:", task.name);

    if (newName && newName.trim() !== "") {
        task.name = newName.trim();
        logTasks();
        renderTasks();
    }
};

// LOG FUNCTION
function logTasks() {
    console.log(JSON.stringify(tasks));
}

// RENDER
function renderTasks() {
    taskDisplay.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.classList.add('task-item');

        // Priority styling
        div.classList.add(task.priority.toLowerCase());

        if (task.isImportant) {
            div.classList.add('important');
        }

        if (task.isCompleted) {
            div.classList.add('completed');
        }

        div.innerHTML = `
            <div>
                <strong>${task.name}</strong><br>
                <small>${task.priority} | ${task.date}</small><br>
                <label>
                    <input type="checkbox" 
                        ${task.isCompleted ? "checked" : ""} 
                        onchange="toggleComplete(${task.id})">
                    Completed
                </label>
            </div>

            <div class="actions">
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskDisplay.appendChild(div);
    });
}