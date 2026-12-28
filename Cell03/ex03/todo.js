// sets the cookie's lifetime to 365 days
const ONE_YEAR = 60 * 60 * 24 * 365;
const list = document.getElementById("ft_list");
const newButton = document.getElementById("new");

// TO DO has cookie, for example: todo_1766734000000=Walk%20a%20dog
function saveTodo(id, text) {
    document.cookie = `todo_${id}=${encodeURIComponent(text)}; max-age=${ONE_YEAR}`;
}

// After a year, The broswer will delete the one-year-old cookie
function deleteTodo(id) {
    document.cookie = `todo_${id}=; max-age=0`;
}

// Put a new div at the top of the list.
function showTodo(id, text) {
    const todo = document.createElement("div");
    todo.textContent = text;

    todo.addEventListener("click", function () {
        if (confirm(`Do you want to remove "${text}"?`)) {
            todo.remove();
            deleteTodo(id);
        }
    });

    list.prepend(todo);
}

// Read the cookies, oldest first, so the newest ends up at the top.
function loadTodos() {
    const todos = [];

    for (const cookie of document.cookie.split("; ")) {
        const [name, value] = cookie.split("=");
        if (name.startsWith("todo_")) {
            todos.push({ id: Number(name.slice(5)), text: decodeURIComponent(value) });
        }
    }

    todos.sort((a, b) => a.id - b.id);
    for (const todo of todos) {
        showTodo(todo.id, todo.text);
    }
}

newButton.addEventListener("click", function () {
    const text = prompt("What do you have to do?");

    // Gives null when you presses Cancel.
    if (text === null || text.trim() === "") {
        return;
    }

    const id = Date.now();
    saveTodo(id, text.trim());
    showTodo(id, text.trim());
});

loadTodos();
