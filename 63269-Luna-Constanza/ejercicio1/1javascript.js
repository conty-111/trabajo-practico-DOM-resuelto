// Seleccionar por id
//_const titulo = document.getElementById("miTitulo");
// Seleccionar con selector CSS (devuelve el primero que coincide)
//_const parrafo = document.querySelector(".descripcion");
// Modificar el texto visible
//_titulo.textContent = "Nuevo título";
// Cambiar un estilo directamente
//_titulo.style.color = "blue";
// Agregar o quitar una clase CSS
//_titulo.classList.add("resaltado");
//_titulo.classList.remove("resaltado")

const titulo= document.getElementById("titulo");
const btnCambiar = document.getElementById("btnCambiar");
btnCambiar.addEventListener("click", function() {
// 1. Cambiá el textContent del título
titulo.textContent = "¡Bienvenido al DOM!";
// 2. Cambiá el color del título a "navy"
titulo.style.color = "navy";
})

