
const users = [
    { id: 1, name: "Antony", password: "123456" },
    { id: 2, name: "Faiber", password: "abcdef" }
];

const form = document.getElementById("login-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let formData = new FormData(e.target);
    let data = {};

    formData.forEach((value, key) => {
        data[key] = value;
    });

    const userFound = users.find(user =>
        user.name === data.name && user.password === data.password
    );


    if (userFound) {
        localStorage.setItem("currentUser", JSON.stringify(userFound));
        window.location.href = "habits.html";
    } else {
        Swal.fire({
            title: "ACCESS DENIED ❌",
            text: "Reason: incorrect credentials",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
});


