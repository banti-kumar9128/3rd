const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let editIndex = null;

document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", createOrUpdateTask);

// CREATE & UPDATE
function createOrUpdateTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  let tasks = getTasks();

  if (editIndex === null) {
    // CREATE
    tasks.push({ text, completed: false });
  } else {
    // UPDATE
    tasks[editIndex].text = text;
    editIndex = null;
    addBtn.textContent = "Create";
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  loadTasks();
}

// READ
function loadTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onclick = () => toggleComplete(index);

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => deleteTask(index);

    actions.append(editBtn, deleteBtn);
    li.append(checkbox, span, actions);
    taskList.appendChild(li);
  });
}

// DELETE
function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

// UPDATE (Edit Mode)
function editTask(index) {
  const tasks = getTasks();
  taskInput.value = tasks[index].text;
  editIndex = index;
  addBtn.textContent = "Update";
}

// MARK COMPLETE
function toggleComplete(index) {
  const tasks = getTasks();
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
