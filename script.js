const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <div>
            <button class="done">✓</button>
            <button class="delete">❌</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

    li.querySelector(".done").onclick = () => {
        li.classList.toggle("completed");
    };

    li.querySelector(".delete").onclick = () => {
        li.remove();
    };
});