const btnCrear = document.getElementById("btn-crear");
const btnEnviarCreacion = document.getElementById("btn-enviar-creacion");
const botonesModificar = document.querySelectorAll(".btn-modificar");
const botonesEliminar = document.querySelectorAll(".btn-eliminar");
const botonesReactivar = document.querySelectorAll(".btn-reactivar");
const btnEnviarModificacion = document.getElementById("btn-enviar-modificacion");
const btnVolver = document.getElementById("btn-volver");
const btnIngresar = document.getElementById("btn-ingresar");
const btnAutocompletar = document.getElementById("btn-autocompletar");


if (btnCrear){
    btnCrear.addEventListener("click", () => {
        window.location.href = "/panel-admin/productos/crear";
    });
};

//boton del form de creacion
if (btnEnviarCreacion){
    btnEnviarCreacion.addEventListener("click", async (evento) => {
        evento.preventDefault();
        const formularioElement = document.getElementById("form-crear-producto");

        //tomo todos los name del form
        const formData = new FormData(formularioElement);

        //fetch para crear el producto
        const respuesta = await fetch("/productos", {
            method: "POST",
            body: formData
        });
        //algun toastify de accion ejecutada con éxito) con algun timeout antes de recargar(?)
        window.location.href = "/panel-admin/productos";
        });
};

if (botonesModificar){
    botonesModificar.forEach(boton => {
        boton.addEventListener("click", (evento) => {
            const id = evento.target.getAttribute("data-id");
            window.location.href = `/panel-admin/productos/modificar/${id}`;
        });
    });
};

//boton del form de modificacion
if (btnEnviarModificacion){
    btnEnviarModificacion.addEventListener("click", async (evento) => {
        evento.preventDefault();
        const formularioElement = document.getElementById("form-modificar-producto");
        const id = formularioElement.getAttribute("data-id");

        const formData = new FormData(formularioElement);

        const respuesta = await fetch(`/productos/${id}`, {
            method: "PUT",
            body: formData
        });
        //algun toastify de accion ejecutada con éxito) con algun timeout antes de recargar(?)
        window.location.href = "/panel-admin/productos";
    })
};

if (botonesEliminar){
    botonesEliminar.forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            const id = evento.target.getAttribute("data-id");
            abrirModalConfirmacion(
                id, 
                "¿Está seguro de que quiere eliminar este producto?", 
                "DELETE", 
                `/productos/${id}/desactivar`
            );
        });
    });
};

if (botonesReactivar){
    botonesReactivar.forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            const id = evento.target.getAttribute("data-id");
            abrirModalConfirmacion(
                id, 
                "¿Está seguro de que quiere reactivar este producto?", 
                "PATCH", 
                `/productos/${id}/reactivar`
            );
        });
    });
};

function abrirModalConfirmacion(id, mensaje, metodo, url) {
    const fondoElement = document.createElement("div");
    fondoElement.id = "contenedor-ventana-modal";

    const ventanaElement = document.createElement("div");
    ventanaElement.id = "ventana-modal";

    const textoElement = document.createElement("p");
    textoElement.textContent = mensaje;

    const confirmarBtn = document.createElement("button");
    confirmarBtn.textContent = "Confirmar";
    confirmarBtn.className = "btn-modal";

    const cancelarBtn = document.createElement("button");
    cancelarBtn.textContent = "Cancelar";
    cancelarBtn.className = "btn-modal";

    confirmarBtn.addEventListener("click", async () => {
        const respuesta = await fetch(url, { method: metodo });
        window.location.reload();
        //algun toastify de accion ejecutada con éxito) con algun timeout antes de recargar(?)
    });

    cancelarBtn.addEventListener("click", () => {
        fondoElement.remove();
    });

    ventanaElement.append(textoElement, cancelarBtn, confirmarBtn);
    fondoElement.append(ventanaElement);
    document.body.append(fondoElement);
}

if (btnVolver){
    btnVolver.addEventListener("click", () => {
        window.location.href = "/panel-admin/productos";
    });
};


if (btnIngresar){
    btnIngresar.addEventListener("click", async (evento) => {
        evento.preventDefault();
        const contraseña = document.getElementById("password");
        const usuario = document.getElementById("usuario");

        if(usuario.value == "admin" && contraseña.value == "admin123"){
            window.location.href = "/panel-admin/productos";
        }
        else{
            alert("Usuario o contraseña incorrectos");
            usuario.value = "" ;
            contraseña.value = "";
        }
    });
};

if (btnAutocompletar){
    btnAutocompletar.addEventListener("click", () => {
        // evento.preventDefault();
        const contraseña = document.getElementById("password");
        const usuario = document.getElementById("usuario");

        contraseña.value = "admin123";
        usuario.value = "admin";

        // const respuesta = await fetch(`/usuarios/${id}`, {
        //     method: "GET"
        // });

        // const datosUsuario = await respuesta.json();
        // contraseña.value = datosUsuario.contraseña;
        // usuario.value = datosUsuario.usuario;
    });
};