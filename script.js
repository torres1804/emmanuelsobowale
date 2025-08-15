// Assignment Reminder App JavaScript
// (Place this in a file called app.js)

const assignmentForm = document.getElementById('assignmentForm');
const assignmentList = document.getElementById('assignmentList');
let assignments = [];

// Request Notification Permission on load
if ('Notification' in window && Notification.permission !== 'granted') {
    Notification.requestPermission();
}

function addAssignment(name, dueDate) {
    assignments.push({ name, dueDate });
    renderAssignments();
}

function getCountdown(dueDate) {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    if (diff <= 0) return "Due!";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    return `${days} day(s), ${hours} hour(s), ${minutes} min(s) left`;
}

function renderAssignments() {
    assignmentList.innerHTML = '';
    assignments.forEach((a, idx) => {
        const li = document.createElement('li');
        li.className = 'assignment-item';
        li.innerHTML = `
            <div class="assignment-title">${a.name}</div>
            <div class="assignment-date">Due: ${a.dueDate}</div>
            <div class="countdown">${getCountdown(a.dueDate)}</div>
        `;
        assignmentList.appendChild(li);

        // Browser Notification 1 day before due
        const due = new Date(a.dueDate);
        const now = new Date();
        const msUntilDue = due - now;
        if (msUntilDue > 0 && msUntilDue < 1000 * 60 * 60 * 24 + 1000) {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification(`Reminder: "${a.name}" is due soon!`);
            }
        }
    });
}

// Update countdowns every minute
setInterval(renderAssignments, 60000);

assignmentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('assignmentName').value.trim();
    const dueDate = document.getElementById('dueDate').value;
    if (name && dueDate) {
        addAssignment(name, dueDate);
        assignmentForm.reset();
    }
});