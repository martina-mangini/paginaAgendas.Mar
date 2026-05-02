const nombre_cliente = document.getElementById("nombre_cliente");

/**
 * @type {HTMLButtonElement}
 */
const boton_continuar = document.getElementById("boton_continuar");

boton_continuar.addEventListener("click", () => {

    event.preventDefault();

    if(nombre_cliente.value == null || nombre_cliente.value == "" || nombre_cliente.value == " "){
        window.alert("Debe ingresar un nombre para poder continuar");
    }
    else{
        window.location.href = "../productos/index.html";
    }
});

