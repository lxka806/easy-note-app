const form = document.querySelector("form");
const taskInput = document.getElementById("noteInput");
const taskContainer = document.getElementById("taskContainer");
const message = document.getElementById("message")

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

// Render tasks on page load
renderTasks();

// Add new task
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const noteText = taskInput.value.trim();
    if (noteText === "") return;

    tasks.push(noteText);
    localStorage.setItem("Tasks", JSON.stringify(tasks));

    renderTasks();
    taskInput.value = "";
});

function renderTasks() {
    taskContainer.innerHTML = "";

    tasks.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "note";

        const p = document.createElement("p");
        p.textContent = item;

        const btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.addEventListener("click", () => {
            tasks.splice(index, 1);
            localStorage.setItem("Tasks", JSON.stringify(tasks));
            renderTasks();
            message.style.display = "flex";

            setTimeout(() => {
                message.style.display = "none";
            }, 1500);
        });

        div.appendChild(p);
        div.appendChild(btn);
        taskContainer.appendChild(div);
    });
}