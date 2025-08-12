
document.getElementById('task-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const taskInput = document.getElementById('task-input');
    const taskDate = document.getElementById('task-date');
    const taskList = document.getElementById('task-list');

    const li = document.createElement('li');
    const taskText = document.createElement('span');
    taskText.textContent = taskInput.value + (taskDate.value ? ' [' + new Date(taskDate.value).toLocaleString() + ']' : '');

    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Done';
    completeBtn.onclick = () => taskText.style.textDecoration = 'line-through';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
        taskInput.value = taskText.textContent.split(' [')[0];
        li.remove();
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => li.remove();

    li.appendChild(taskText);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
    taskDate.value = '';
});
