document.addEventListener("DOMContentLoaded", () => {

    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    const addBtn = document.getElementById("addBtn");
    const filterBtn = document.getElementById("filterBtn");
    const todoList = document.getElementById("todoList");

    let todos = [];
    let showPendingOnly = false;

    function renderTodos() {
        todoList.innerHTML = "";

        const data = showPendingOnly
            ? todos.filter(todo => todo.status === "Pending")
            : todos;

        if (data.length === 0) {
            todoList.innerHTML = `
                <tr>
                    <td colspan="4" class="empty">No task found</td>
                </tr>
            `;
            return;
        }

        data.forEach(todo => {
            const tr = document.createElement("tr");

            const statusBtn = document.createElement("button");
            statusBtn.textContent = todo.status;
            statusBtn.className = "status-btn";
            statusBtn.addEventListener("click", () => {
                todo.status = todo.status === "Pending" ? "Done" : "Pending";
                renderTodos();
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener("click", () => {
                todos = todos.filter(t => t !== todo);
                renderTodos();
            });

            tr.innerHTML = `
                <td>${todo.task}</td>
                <td>${todo.date}</td>
                <td></td>
                <td></td>
            `;

            tr.children[2].appendChild(statusBtn);
            tr.children[3].appendChild(deleteBtn);

            todoList.appendChild(tr);
        });
    }

    addBtn.addEventListener("click", () => {
        const task = taskInput.value.trim();
        const date = dateInput.value;

        if (!task || !date) {
            alert("Task dan tanggal wajib diisi!");
            return;
        }

        todos.push({
            task,
            date,
            status: "Pending"
        });

        taskInput.value = "";
        dateInput.value = "";

        renderTodos();
    });

    filterBtn.addEventListener("click", () => {
        showPendingOnly = !showPendingOnly;
        filterBtn.textContent = showPendingOnly ? "Show All" : "Filter Pending";
        renderTodos();
    });

    renderTodos();
});