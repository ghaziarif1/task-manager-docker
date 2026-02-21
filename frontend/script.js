// Get API URL from environment or use default
const API_URL = window.API_URL || 'http://localhost:3000';

const taskForm = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');
const titleInput = document.getElementById('titleInput');
const descriptionInput = document.getElementById('descriptionInput');
const statusInput = document.getElementById('statusInput');

// Load tasks on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});

// Handle form submission
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        status: statusInput.value
    };

    if (!formData.title) {
        showError('Please enter a task title');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error('Failed to add task');
        }

        // Parse created task and update UI immediately
        const created = await response.json();
        taskForm.reset();
        // Prepend newly created task to the list for immediate feedback
        const existingLoading = tasksContainer.querySelector('.loading');
        if (existingLoading) existingLoading.remove();
        tasksContainer.insertAdjacentHTML('afterbegin', createTaskCard(created));
        // Optionally reload full list in background
        loadTasks().catch(()=>{});
    } catch (error) {
        console.error('Error adding task:', error);
        showError('Failed to add task. Please try again.');
    }
});

// Load all tasks
async function loadTasks() {
    try {
        tasksContainer.innerHTML = '<div class="loading">Loading tasks...</div>';

        const response = await fetch(`${API_URL}/api/tasks`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch tasks');
        }

        const tasks = await response.json();

        if (tasks.length === 0) {
            tasksContainer.innerHTML = '<div class="loading">No tasks yet. Create one to get started!</div>';
            return;
        }

        tasksContainer.innerHTML = tasks.map(task => createTaskCard(task)).join('');
    } catch (error) {
        console.error('Error loading tasks:', error);
        tasksContainer.innerHTML = `<div class="error">Failed to load tasks. Please refresh the page.</div>`;
    }
}

// Create a task card HTML
function createTaskCard(task) {
    return `
        <div class="task-card">
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <span class="task-status status-${task.status}">${task.status}</span>
            </div>
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-actions">
                <button class="btn btn-edit" onclick="editTask(${task.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        </div>
    `;
}

// Delete a task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/tasks/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete task');
        }

        await loadTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
        showError('Failed to delete task. Please try again.');
    }
}

// Edit a task (simple implementation)
async function editTask(id) {
    try {
        const response = await fetch(`${API_URL}/api/tasks/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch task');
        }

        const task = await response.json();

        const newTitle = prompt('Edit task title:', task.title);
        if (newTitle === null) return;

        const newDescription = prompt('Edit task description:', task.description);
        if (newDescription === null) return;

        const newStatus = prompt('Edit task status (pending, in-progress, completed):', task.status);
        if (newStatus === null) return;

        const response2 = await fetch(`${API_URL}/api/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: newTitle,
                description: newDescription,
                status: newStatus
            })
        });

        if (!response2.ok) {
            throw new Error('Failed to update task');
        }

        await loadTasks();
    } catch (error) {
        console.error('Error editing task:', error);
        showError('Failed to edit task. Please try again.');
    }
}

// Show error message
function showError(message) {
    const error = document.createElement('div');
    error.className = 'error';
    error.textContent = message;
    tasksContainer.parentNode.insertBefore(error, tasksContainer);

    setTimeout(() => error.remove(), 5000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
