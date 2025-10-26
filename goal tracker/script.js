const form = document.getElementById("taskForm");
const columns = document.querySelectorAll(".column");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  // Clear existing tasks
  columns.forEach((col) => col.querySelectorAll(".task").forEach((task) => task.remove()));

  // Render each task
  tasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task";
    div.draggable = true;
    div.id = task.id;
    div.innerHTML = `
      <strong>${task.title}</strong>
      <button class="delete-btn" onclick="deleteTask('${task.id}')">✕</button>
      <p>${task.description}</p>
    `;

    div.addEventListener("dragstart", drag);
    document.getElementById(task.status).appendChild(div);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();

  if (title === "") return;

  const newTask = {
    id: Date.now().toString(),
    title,
    description: desc,
    status: "todo",
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  form.reset();
});

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

// --- Drag and Drop Handlers ---
function allowDrop(event) {
  event.preventDefault();
  event.currentTarget.classList.add("drag-over");
}

function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}

function drop(event) {
  event.preventDefault();
  const id = event.dataTransfer.getData("text");
  const task = tasks.find((t) => t.id === id);
  const newStatus = event.currentTarget.id;
  task.status = newStatus;
  saveTasks();
  renderTasks();
  event.currentTarget.classList.remove("drag-over");
}

columns.forEach((col) => {
  col.addEventListener("dragleave", (e) => e.currentTarget.classList.remove("drag-over"));
});

renderTasks();
