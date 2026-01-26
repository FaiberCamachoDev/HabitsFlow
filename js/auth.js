//Usuarios simulados
let users = [{
    id: 1,
    name: "Antony",
    password: "123456"
}, 
{
    id: 2,
    name: "Faiber",
    password: "abcdef"
}];

const form = document.getElementById("login-form");
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");
// const errorMsg = document.getElementById("errorMsg");

// document.getElementById("login-form").addEventListener("submit", (e) => {
//     e.preventDefault()


//     console.log("sore")

// })

document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();

    // const email = emailInput.value.trim();
    // const password = passwordInput.value.trim();

    // if (email === "" || password === ""){
    //     errorMsg.textContent = "Todos los campos son obligatorios";
    //     return;
    // }


    let formData = new FormData(e.target)
    let data = {}
    formData.forEach((value,key) => {
        data[key] =  value;
    })
    

    //Buscar usuario
    const userFound = users.find(user =>
        user.name === data.name && user.password === data.password
    );



    if(userFound) {
        window.location.replace("habits.html")
    } 
    if(!userFound) {
        Swal.fire({
            title: "ACCESS DENIED ❌",
            text: "Reason: incorrect credentials",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
});

