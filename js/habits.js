const currentUser = JSON.parse(localStorage.getItem("currentUser"));
document.getElementById("welcome").textContent = `Hola, ${currentUser.name}`;

const habitForm = document.getElementById("habitForm");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");

const pendingList = document.getElementById("pendingList");
const progressList = document.getElementById("progressList");
const completedList = document.getElementById("completedList");

//get habits
let habits = JSON.parse(localStorage.getItem(`habits_${currentUser.id}`)) || [];

habitForm.addEventListener("submit", e => {
    e.preventDefault();
    const habit = {
        id: Date.now(),
        title: titleInput.value,
        priority: priorityInput.value,
        status: "pending",
        createdAt: new Date().toISOString()
    };
    habits.push(habit);
    sabeHabits();
    renderHabits();

    habitForm.reset();
})












function logout(){
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}