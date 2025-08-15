const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load saved tasks
window.onload = () => {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    taskList.innerHTML = saved;
  }
};

function addTask() {
  const task = taskInput.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  li.innerHTML = `${task} <span class="delete" onclick="deleteTask(this)">✖</span>`;
  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

function deleteTask(element) {
  element.parentElement.remove();
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}