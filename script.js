const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAll = document.getElementById("clearAll");


addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Boş buraxmaq olmaz!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
});

taskList.addEventListener("click", function (e) {
    if (e.target.closest(".delete")) {
        e.target.closest("li").remove();
    }
});


clearAll.addEventListener("click", function () {
    taskList.innerHTML = "";
});