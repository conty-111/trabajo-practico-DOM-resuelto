const inputNombre = document . getElementById ("inputNombre");

const preview = document . getElementById ("preview");

// Escuch á el evento " input " del campo de texto
inputNombre . addEventListener ("input", function () {

    const nombre = inputNombre.value;

    // Si el campo est á vacío mostrar " Escribi tu nombre arriba ."
    if (nombre === "") {

    preview.textContent = "Escribí tu nombre arriba.";
    } 
    // Si no mostrar " Holá, [ nombre ]!"
    else {

    preview.textContent = "Hola, " + nombre + "!";

    }   

});



