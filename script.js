
// 1. SELECT HTML ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


// 2. CREATE ARRAY AND LOAD DATA

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// 3. SAVE TASKS

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 4. DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    tasks.map(function(task) {

        const li = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "gray";
        }

        // DONE / UNDO BUTTON

        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed ? "Undo" : "Done";

        completeButton.addEventListener("click", function() {

            const selectedTask = tasks.find(function(item) {
                return item.id === task.id;
            });

            selectedTask.completed = !selectedTask.completed;

            saveTasks();
            displayTasks();
        });


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.style.background = "orange";
        editButton.style.marginLeft = "5px";

        editButton.addEventListener("click", function() {

            const newName = prompt("Edit your task:", task.name);

            if (newName === null) {
                return;
            }

            if (newName.trim() === "") {
                alert("Task cannot be empty!");
                return;
            }

            task.name = newName.trim();

            saveTasks();
            displayTasks();

        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.background = "red";
        deleteButton.style.marginLeft = "5px";

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });


        // ADD ELEMENTS TO LIST

        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}


// 5. ADD NEW TASK

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";

});


// 6. DISPLAY SAVED TASKS

displayTasks();
