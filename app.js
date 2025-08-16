
    document.addEventListener("DOMContentLoaded", loadTasks);

    function addTask() {
      const taskInput = document.getElementById("taskInput");
      const taskText = taskInput.value.trim();

      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      const task = {
        text: taskText,
        completed: false
      };

      saveTask(task);
      renderTask(task);
      taskInput.value = "";
    }

    function renderTask(task) {
      const taskList = document.getElementById("taskList");

      const li = document.createElement("li");
      li.innerHTML = `
        <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
        <div class="actions">
          <button class="done" onclick="toggleTask(this)">✔</button>
          <button class="delete" onclick="deleteTask(this)">✖</button>
        </div>
      `;

      taskList.appendChild(li);
    }

    function toggleTask(button) {
      const li = button.parentElement.parentElement;
      const span = li.querySelector("span");
      span.classList.toggle("completed");

      updateLocalStorage();
    }

    function deleteTask(button) {
      const li = button.parentElement.parentElement;
      li.remove();
      updateLocalStorage();
    }

    // Save to Local Storage
    function saveTask(task) {
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function loadTasks() {
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.forEach(task => renderTask(task));
    }

    function updateLocalStorage() {
      const tasks = [];
      document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
          text: li.querySelector("span").innerText,
          completed: li.querySelector("span").classList.contains("completed")
        });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  