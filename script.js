// ---------- State ----------
// In Project 1, data lives only in the browser (localStorage).
// In Project 2/3 this same shape of data will come from a real API instead.

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
let currentFilter = 'all';

const taskForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskPriorityInput = document.getElementById('task-priority');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const emptyState = document.getElementById('empty-state');
const navLinks = document.querySelectorAll('.nav-link');

// ---------- Persistence ----------
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ---------- CRUD ----------
function addTask(title, priority) {
  tasks.push({
    id: Date.now().toString(),
    title,
    priority,
    done: false
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

// ---------- Rendering ----------
function getFilteredTasks() {
  if (currentFilter === 'pending') return tasks.filter(t => !t.done);
  if (currentFilter === 'done') return tasks.filter(t => t.done);
  return tasks;
}

function render() {
  const filtered = getFilteredTasks();
  taskList.innerHTML = '';

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item${task.done ? ' done' : ''}`;
    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} aria-label="Mark task done">
      <span class="task-title">${escapeHtml(task.title)}</span>
      <span class="priority-badge priority-${task.priority}">${task.priority}</span>
      <button class="btn-delete" aria-label="Delete task" title="Delete">✕</button>
    `;

    li.querySelector('.task-checkbox').addEventListener('change', () => toggleTask(task.id));
    li.querySelector('.btn-delete').addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(li);
  });

  taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? '' : 's'}`;
  emptyState.style.display = filtered.length === 0 ? 'block' : 'none';
}

// Basic escaping so a task title can't inject HTML
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---------- Events ----------
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = taskTitleInput.value.trim();
  if (!title) return;
  addTask(title, taskPriorityInput.value);
  taskTitleInput.value = '';
  taskTitleInput.focus();
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    currentFilter = link.dataset.filter;
    render();
  });
});

// ---------- Init ----------
render();
