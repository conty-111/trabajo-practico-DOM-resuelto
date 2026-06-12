/*const campo = document.getElementById("miInput");

// Al hacer clic en un botón, leer lo que escribió el usuario
boton.addEventListener("click", function() {
const texto = campo.value;   // lee el texto del input

console.log("Escribiste:", texto);
campo.value = "";     // limpia el campo
});*/


const inputUsuario = document.getElementById("usuario");
const inputContraseña = document.getElementById("contraseña");

const btnLogin = document.getElementById("btnLogin");

const mensaje = document.getElementById("mensaje");

// Limpiar el mensaje cuando el usuario empieza a escribir
inputUsuario.addEventListener("input", function() {
   //borrar el texto del mensaje
   mensaje.textContent = "..."
});

inputContraseña.addEventListener("input", function() {
    // borrar el texto del mensaje
    mensaje.textContent = "..."
});

btnLogin.addEventListener("click", function() {
    const usuario = inputUsuario.value.trim();
    const contraseña  = inputContraseña.value.trim();

    // Validar campos vacíos
    if (usuario === "" || contraseña === "") {
        mensaje.textContent = "Completa todos los campos";
        mensaje.style.color = "red";
    }
    // Validar usuario y contraseña correctos
    else if (usuario === "admin" && contraseña === "1234") {
        mensaje.textContent = "¡Bienvenido, admin!";
        mensaje.style.color = "green";
    }
    else {
        mensaje.textContent = "Credenciales incorrectas";
        mensaje.style.color = "red";
    }
    // Mostrar mensaje correspondiente con color
});








