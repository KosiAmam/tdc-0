const DUE = new Date('2026-04-16T18:00:00Z');

function getTimeLabel(due) {
  const diff = due - Date.now();

  if (diff >= 0) {
    const mins = Math.floor(diff / 60_000);
    const hours = Math.floor(diff / 3_600_000);
    const days = Math.floor(diff / 86_400_000);

    if (days >= 2) return { text: `Due in ${days} days`, cls: 'normal' };
    if (hours >= 24) return { text: 'Due tomorrow', cls: 'soon' };
    if (hours >= 1)
      return { text: `Due in ${hours} hr${hours > 1 ? 's' : ''}`, cls: 'soon' };
    if (mins >= 1) return { text: `Due in ${mins} min`, cls: 'soon' };
    return { text: 'Due now!', cls: 'soon' };
  }

  const abs = Math.abs(diff);
  const mins = Math.floor(abs / 60_000);
  const hours = Math.floor(abs / 3_600_000);
  const days = Math.floor(abs / 86_400_000);

  if (days >= 1)
    return {
      text: `Overdue by ${days} day${days > 1 ? 's' : ''}`,
      cls: 'overdue',
    };
  if (hours >= 1)
    return {
      text: `Overdue by ${hours} hr${hours > 1 ? 's' : ''}`,
      cls: 'overdue',
    };
  return { text: `Overdue by ${mins || 1} min`, cls: 'overdue' };
}

function updateTime() {
  const el = document.getElementById('timeRemaining');
  const icon = el.querySelector('svg');
  const { text, cls } = getTimeLabel(DUE);

  el.textContent = text;
  if (icon) el.prepend(icon);
  el.className = `time-remaining ${cls}`;
}

updateTime();
setInterval(updateTime, 60_000);

const checkbox = document.getElementById('completeTask');
const title = document.getElementById('todo-title');
const statusEl = document.getElementById('todoStatus');

checkbox.addEventListener('change', () => {
  const done = checkbox.checked;

  title.classList.toggle('done', done);

  statusEl.textContent = done ? 'Done' : 'Pending';
  statusEl.setAttribute(
    'aria-label',
    `Task status: ${done ? 'Done' : 'Pending'}`
  );
  statusEl.classList.toggle('done-status', done);
});


document
  .querySelector('[data-testid="test-todo-edit-button"]')
  .addEventListener('click', () => console.log('edit clicked'));

document
  .querySelector('[data-testid="test-todo-delete-button"]')
  .addEventListener('click', () => alert('Delete clicked'));
