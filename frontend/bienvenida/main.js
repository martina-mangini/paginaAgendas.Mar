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

//--------SECCION VALIDACION--------
const form = document.getElementById("my-form");
const nombreInput = document.getElementById("nombre");

form.addEventListener("submit", (e) =>{ 
    e.preventDefault();

    form.classList.add("was-validated");//le digo a bootstrap valida lo que esta en el formulario

    if(form.checkValidity()){// si da true(si no hay problema)

        //primero guardo el nombre ingresado
        localStorage.setItem("usuario", nombreInput.value);

        //una ves validado y guadado el nombre redirecciono a productos
        window.location.href = "../productos/productos.html";
    };
});
//-----------------------------------