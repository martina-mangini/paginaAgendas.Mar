const btnCrear = document.getElementById("btn-crear");
const btnEnviarCreacion = document.getElementById("btn-enviar-creacion");
const botonesModificar = document.querySelectorAll(".btn-modificar");
const botonesEliminar = document.querySelectorAll(".btn-eliminar");
const botonesReactivar = document.querySelectorAll(".btn-reactivar");
const btnEnviarModificacion = document.getElementById("btn-enviar-modificacion");
const btnVolver = document.getElementById("btn-volver");


if (btnCrear){
    btnCrear.addEventListener("click", () => {
        window.location.href = "/panel-admin/productos/crear";
    });
};

//boton del form de creacion
if (btnEnviarCreacion){
    btnEnviarCreacion.addEventListener("click", async (evento) => {
        evento.preventDefault();
        const formularioElment = document.getElementById("form-crear-producto");

        //prueba para ver como llega el form mandandolo como json
        const datos = {
            nombre: document.getElementById("nombre").value,
            imagen: document.getElementById("imagen").value, 
            categoria: document.getElementById("categoria").value,
            precio: document.getElementById("precio").value,
            descripcion: document.getElementById("descripcion").value
        };
        console.log(datos);
        const respuesta = await fetch("/productos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });

        //PARA CUANDO USEMOS MULTER Y SE PUEDA PARSEAR multipart/form-data(?)
        //tomo todos los name del form
        //const formData = new FormData(formularioElment);
        //fetch para crear el producto
        //const respuesta = await fetch("/productos", {
        //    method: "POST",
        //    body: formData
        //});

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
        const formularioElment = document.getElementById("form-modificar-producto");
        const id = formularioElment.getAttribute("data-id");

        //prueba para ver como llega el form mandandolo como json
        const datosModificados = {
            nombre: document.getElementById("nombre").value,
            imagen: document.getElementById("imagen").value, 
            precio: document.getElementById("precio").value,
        };
        console.log(datosModificados);
        const respuesta = await fetch(`/productos/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosModificados)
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