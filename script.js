const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");

 
 const priorityOrder = { High: 1, Medium: 2, Low: 3 };
    const celebration = document.getElementById("celebration");
    const app = document.getElementById("app");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function addTask() {
        if (!taskInput.value || !deadline.value) return;

        tasks.push({
            text: taskInput.value,
            priority: priority.value,
            deadline: deadline.value,
            createdOn: new Date().toLocaleDateString(),
            completed: false
        });

        taskInput.value = "";
        saveTasks();
        renderTasks();
    }

    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority");
    const deadline = document.getElementById("deadline");

    function getRemainingDays(date) {
        return Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
    }

    function renderTasks() {
        taskList.innerHTML = "";
        tasks.sort((a,b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

        tasks.forEach((task, index) => {
            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.onchange = () => toggleTask(index);

            const content = document.createElement("div");
            content.className = "task-content";

            const days = getRemainingDays(task.deadline);
            const timeClass = days >= 3 ? "time-good" : "time-bad";
            const timeText = days > 0 ? `${days} days left` : "Deadline passed";

            content.innerHTML = `
                <strong class="${task.completed ? 'done' : ''}">${task.text}</strong>
                <small>Priority: ${task.priority}</small>
                <small>Created: ${task.createdOn}</small>
                <small class="${timeClass}">${timeText}</small>
            `;

            const del = document.createElement("button");
            del.textContent = "×";
            del.onclick = () => deleteTask(index);

            li.append(checkbox, content, del);
            taskList.appendChild(li);
        });

        updateProgress();
    }

    function toggleTask(i) {
        tasks[i].completed = !tasks[i].completed;
        saveTasks();
        renderTasks();
    }

    function deleteTask(i) {
        tasks.splice(i, 1);
        saveTasks();
        renderTasks();
    }

    function updateProgress() {
        const completed = tasks.filter(t => t.completed).length;
        const percent = tasks.length === 0 ? 0 : (completed / tasks.length) * 100;
        progressBar.style.width = percent + "%";

        if (tasks.length > 0 && completed === tasks.length) {
            celebration.style.display = "block";
            app.classList.add("blur");
        } else {
            celebration.style.display = "none";
            app.classList.remove("blur");
        }
    }

    function closeCelebration() {
        celebration.style.display = "none";
        app.classList.remove("blur");
    }

    renderTasks();