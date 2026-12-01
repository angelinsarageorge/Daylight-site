// Show today's date
const today = document.getElementById('today');
today.textContent = new Date().toLocaleDateString(undefined, {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// Daily quotes
const quotes = [
  'You don’t have to be perfect. You just have to begin.',
  'Small steps every day add up to big change.',
  'You are allowed to learn at your own pace.',
  'Progress, not perfection.',
  'Do what you can, with what you have, where you are.',
  'A little effort today makes tomorrow easier.',
  'Believe in the person you are becoming.'
];
document.getElementById('quoteBtn').addEventListener('click', () => {
  const quoteEl = document.getElementById('quote');
  let nextQuote = quotes[Math.floor(Math.random() * quotes.length)];
  if (nextQuote === quoteEl.textContent && quotes.length > 1) {
    nextQuote = quotes[(quotes.indexOf(nextQuote) + 1) % quotes.length];
  }
  quoteEl.textContent = nextQuote;
});

// Task list (saved in this browser)
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyMessage = document.getElementById('emptyMessage');
let tasks = JSON.parse(localStorage.getItem('daylightTasks') || '[]');

function saveTasks() {
  localStorage.setItem('daylightTasks', JSON.stringify(tasks));
}
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Mark task complete');
    checkbox.addEventListener('change', () => {
      tasks[index].completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = '×';
    del.setAttribute('aria-label', 'Delete task');
    del.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });
    li.append(checkbox, span, del);
    taskList.appendChild(li);
  });
  const completed = tasks.filter(task => task.completed).length;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  document.getElementById('taskCount').textContent = `${completed} of ${tasks.length} completed`;
  document.getElementById('progressText').textContent = `${percent}%`;
  document.getElementById('progressBar').style.width = `${percent}%`;
  emptyMessage.style.display = tasks.length ? 'none' : 'block';
}
taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = '';
  taskInput.focus();
});
renderTasks();

// Simple 25-minute focus timer
let remainingSeconds = 25 * 60;
let timerInterval = null;
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
function updateTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
startBtn.addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = 'Start';
  } else {
    if (remainingSeconds <= 0) remainingSeconds = 25 * 60;
    timerInterval = setInterval(() => {
      remainingSeconds--;
      updateTimer();
      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        startBtn.textContent = 'Start';
        alert('Focus session complete! Take a short break ☀');
      }
    }, 1000);
    startBtn.textContent = 'Pause';
  }
});
document.getElementById('resetBtn').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  remainingSeconds = 25 * 60;
  startBtn.textContent = 'Start';
  updateTimer();
});
updateTimer();
