const todoForm = document.getElementById('todo-form');
const todoList = document.getElementById('todo-list');
const todoTitle = document.getElementById('todo-title');
const todoDue = document.getElementById('todo-due');

let tasks = [];

function addTodo() {
    const title = todoTitle.value.trim();
    const dueDate = todoDue.value;

    if (!title) {
        alert('Por favor, escribe una descripción para la tarea.');
        return;
    }

    if (!dueDate) {
        alert('Por favor, selecciona una fecha de vencimiento.');
        return;
    }

    const task = {
        id: Date.now(),
        title,
        dueDate
    };

    tasks.push(task);
    todoTitle.value = '';
    todoDue.value = '';
    renderTodos();
}

function deleteTodo(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTodos();
}

function renderTodos() {
    if (tasks.length == 0) {
        todoList.innerHTML = '<p class="empty">No hay tareas aún. Añade una tarea para comenzar.</p>';
        return;
    }

    todoList.innerHTML = tasks.map(task => {
        return `
            <div class="todo-item">
                <div class="todo-info">
                    <strong>${task.title}</strong>
                    <span>Vence el ${formatDate(task.dueDate)}</span>
                </div>
                <button class="delete-button" onclick="deleteTodo(${task.id})">Eliminar</button>
            </div>
        `;
    }).join('');
}

todoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    addTodo();
});

renderTodos();
