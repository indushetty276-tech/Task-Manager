// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");
  const clearAllBtn = document.getElementById("clear-all");
  const clearCompletedBtn = document.getElementById("clear-completed");

  // Load tasks from localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Render all tasks
  function renderTasks() {
    list.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = task.completed ? "completed" : "";
      li.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""} data-index="${index}" />
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="delete-btn" data-index="${index}">🗑️</button>
      `;
      list.appendChild(li);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  // Escape HTML to avoid injection
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  // Add new task
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    tasks.push({ text, completed: false });
    input.value = "";
    renderTasks();
  });

  // Handle clicks (delete / toggle complete)
  list.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (e.target.classList.contains("delete-btn")) {
      tasks.splice(index, 1);
    } else if (e.target.type === "checkbox") {
      tasks[index].completed = e.target.checked;
    }
    renderTasks();
  });

  // Clear completed tasks
  clearCompletedBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.completed);
    renderTasks();
  });

  // Clear all tasks
  clearAllBtn.addEventListener("click", () => {
    if (confirm("Delete all tasks?")) {
      tasks = [];
      renderTasks();
    }
  });

  // Initial render
  renderTasks();
});
