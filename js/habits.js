import { getHabits, saveHabits, getSession, clearSession } from "./storage.js";
import { renderHabits, updateStats } from "./ui.js";

const currentUser = getSession();
if (!currentUser) location.href = "index.html";

document.getElementById("welcome").textContent = `Hello, ${currentUser.name}`;

const habitForm = document.getElementById("habitForm");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const frequencyInput = document.getElementById("frequency");

let habits = getHabits(currentUser.id);
let draggedHabitId = null;

habitForm.addEventListener("submit", e => {
    e.preventDefault();

    const habit = {
        id: Date.now(),
        title: titleInput.value,
        priority: priorityInput.value,
        frequency: frequencyInput.value,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    habits.push(habit);
    saveHabits(currentUser.id, habits);
    draw();
    habitForm.reset();
});

// function editHabit(id) {
//     const habit = habits.find(h => h.id === id);
//     const newTitle = prompt("Edit habit", habit.title);
//     if (newTitle) habit.title = newTitle;
//     saveHabits(currentUser.id, habits);
//     draw();
// }

// function deleteHabit(id) {
//     habits = habits.filter(h => h.id !== id);
//     saveHabits(currentUser.id, habits);
//     draw();
// }

function dragStart(e) {
    draggedHabitId = e.target.dataset.id;
}

function dropHabit(e) {
    e.preventDefault();
    const columnId = e.currentTarget.id;

    let newStatus = "pending";
    if (columnId === "progressList") newStatus = "progress";
    if (columnId === "completedList") newStatus = "completed";

    const habit = habits.find(h => h.id == draggedHabitId);
    habit.status = newStatus;

    saveHabits(currentUser.id, habits);
    draw();
}

function logout() {
    clearSession();
    location.href = "index.html";
}

window.logout = logout;

const columns = ["pendingList", "progressList", "completedList"];
columns.forEach(id => {
    const col = document.getElementById(id);
    col.addEventListener("dragover", e => e.preventDefault());
    col.addEventListener("drop", dropHabit);
});

function draw() {
    renderHabits(habits, { editHabit, deleteHabit, dragStart });
    updateStats(habits);
}

draw();
