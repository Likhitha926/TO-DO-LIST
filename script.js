let currentUser = null;
let tasks = [];

/* PAGE ELEMENTS */
const landing = document.getElementById("landing");
const auth = document.getElementById("auth");
const todoApp = document.getElementById("todoApp");

/* PAGE LOAD LOGIC */
window.onload = () => {
    const loggedInUser = localStorage.getItem("currentUser");
    const signupDone = localStorage.getItem("signupSuccess");

    if (loggedInUser) {
        currentUser = loggedInUser;
        loadUser();
    } else if (signupDone) {
        showAuth();
        localStorage.removeItem("signupSuccess");
    } else {
        showLanding();
    }
};

/* PAGE CONTROLS */
function showLanding() {
    landing.style.display = "block";
    auth.style.display = "none";
    todoApp.style.display = "none";
}

function goToAuth() {
    landing.style.display = "none";
    auth.style.display = "block";
    todoApp.style.display = "none";
}

function goToLanding() {
    showLanding();
}

function showAuth() {
    landing.style.display = "none";
    auth.style.display = "block";
    todoApp.style.display = "none";
}

/* SIGNUP */
function signup() {
    const u = username.value.trim();
    const p = password.value.trim();

    if (!u || !p) {
        alert("Fill all fields");
        return;
    }

    if (localStorage.getItem(u)) {
        alert("User already exists");
        return;
    }

    localStorage.setItem(u, JSON.stringify({
        password: p,
        tasks: []
    }));

    localStorage.setItem("signupSuccess", "true");
    alert("Signup successful! Please login.");
    location.reload();
}

/* LOGIN */
function login() {
    const u = username.value.trim();
    const p = password.value.trim();
    const data = JSON.parse(localStorage.getItem(u));

    if (!data || data.password !== p) {
        alert("Invalid credentials");
        return;
    }

    localStorage.setItem("currentUser", u);
    location.reload();
}

/* LOAD USER DASHBOARD */
function loadUser() {
    landing.style.display = "none";
    auth.style.display = "none";
    todoApp.style.display = "block";

    document.getElementById("welcome").innerText = `Welcome, ${currentUser}`;
    tasks = JSON.parse(localStorage.getItem(currentUser)).tasks;
    loadTasks();
}

/* ADD TASK */
function addTask() {
    const text = taskInput.value.trim();
    const date = dueDate.value;
    const cat = category.value;

    if (!text) {
        alert("Task cannot be empty");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        date,
        category: cat,
        completed: false
    });

    saveTasks();
    taskInput.value = "";
    loadTasks();
}

/* LOAD TASKS */
function loadTasks() {
    const searchText = search.value.toLowerCase();
    taskList.innerHTML = "";

    tasks
        .filter(t => t.text.toLowerCase().includes(searchText))
        .forEach(task => {
            const li = document.createElement("li");
            li.className = task.completed ? "completed" : "";

            li.innerHTML = `
                <label>
                    <input type="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleTask(${task.id})">
                    <span>${task.text}</span>
                </label>
                <div class="category">
                    ${task.category} | Due: ${task.date || "N/A"}
                </div>
                <button onclick="deleteTask(${task.id})">Delete</button>
            `;

            taskList.appendChild(li);
        });
}

/* TOGGLE COMPLETE */
function toggleTask(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks();
    loadTasks();
}

/* DELETE TASK */
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    loadTasks();
}

/* CLEAR COMPLETED */
function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    loadTasks();
}

/* SAVE TASKS */
function saveTasks() {
    const userData = JSON.parse(localStorage.getItem(currentUser));
    userData.tasks = tasks;
    localStorage.setItem(currentUser, JSON.stringify(userData));
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("currentUser");
    location.reload();
}
