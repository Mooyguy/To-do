const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Array to store tasks
let tasks = [];

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Add to tasks array
  tasks.push({ text: taskText, status: "pending" });

  // Update UI
  renderTasks();

  // Clear input
  taskInput.value = "";
}

// Render tasks dynamically
function renderTasks() {
  taskList.innerHTML = ""; // Clear list before re-rendering

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Apply completed style if needed
    if (task.status === "completed") {
      li.classList.add("completed");
    }

    // Task text span
    const span = document.createElement("span");
    span.textContent = task.text;

    // Toggle completion
    span.addEventListener("click", () => {
      tasks[index].status = tasks[index].status === "pending" ? "completed" : "pending";
      renderTasks();
    });

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.innerHTML = '<i class="fa fa-trash"></i>';
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      tasks.splice(index, 1); // Remove from array
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}
