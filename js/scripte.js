// An empty array to store the tasks
let tasks = [];

// Function to add a new task
function addTask() {
  const input = document.getElementById("taskInput"); // Get the input element
  const name = input.value.trim(); // Get the text and remove extra spaces

  if (!name) return; // If input is empty, stop here

  // Add the task to the array
  tasks.push({ name, done: false });

  input.value = ""; // Clear the input field
  renderTasks(); // Show updated tasks on the screen
}

// Function to display all tasks
function renderTasks() {
  const list = document.getElementById("taskList"); // Get the list container
  list.innerHTML = ""; // Clear the list before re-adding tasks

  // Loop through each task and add it to the page
  tasks.forEach((task, i) => {
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <!-- Task name with line-through if completed -->
        <span style="${task.done ? 'text-decoration:line-through;opacity:0.6' : ''}">
          ${task.name}
        </span>

        <!-- Buttons: checkbox to mark as done and delete button -->
        <div class="d-flex align-items-center">
          <!-- Checkbox to mark task as done -->
          <input type="checkbox" class="form-check-input me-2" ${task.done ? "checked" : ""} onchange="toggle(${i})">

          <!-- Button to delete the task -->
          <button class="btn btn-danger btn-sm" onclick="removeTask(${i})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </li>
    `;
  });
}

// Function to toggle task status (done or not)
function toggle(i) {
  tasks[i].done = !tasks[i].done; // Flip the done value
  renderTasks(); // Re-render the list
}

// Function to remove a task
function removeTask(i) {
  tasks.splice(i, 1); // Remove task at index i
  renderTasks(); // Re-render the list
}
