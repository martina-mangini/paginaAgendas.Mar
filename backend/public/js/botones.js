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

        if (respuesta.ok) {
            Toastify({
                text: "Producto creado con éxito",
                duration: 2000,
                backgroundColor: "#2ecc71"
            }).showToast();
            setTimeout(() => {
                window.location.href = "/panel-admin/productos";
            }, 2000);
        } else {
            const datos = await respuesta.json();
            Toastify({
                text: datos.error || "Error al crear el producto",
                duration: 3000,
                backgroundColor: "#e74c3c"
            }).showToast();
        }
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

        if (respuesta.ok) {
            Toastify({
                text: "Producto modificado con éxito",
                duration: 2000,
                backgroundColor: "#2ecc71"
            }).showToast();
            setTimeout(() => {
                window.location.href = "/panel-admin/productos";
            }, 2000);
        } else {
            const datos = await respuesta.json();
            Toastify({
                text: datos.error || "Error al modificar el producto",
                duration: 3000,
                backgroundColor: "#e74c3c"
            }).showToast();
        }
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

    
    const botonesDiv = document.createElement("div");
    botonesDiv.className = "contenedor-botones-modal";

    botonesDiv.append(cancelarBtn, confirmarBtn);

    
    confirmarBtn.addEventListener("click", async () => {

        const respuesta = await fetch(url, {
            method: metodo
        });

        if (respuesta.ok) {

            Toastify({
                text: "Operación realizada con éxito",
                duration: 2000,
                backgroundColor: "#2ecc71"
            }).showToast();

            fondoElement.remove();

            setTimeout(() => {
                window.location.reload();
            }, 1000);

        } else {

            Toastify({
                text: "Ocurrió un error",
                duration: 2000,
                backgroundColor: "#e74c3c"
            }).showToast();
        }

    });

    cancelarBtn.addEventListener("click", () => {
        fondoElement.remove();
    });

    ventanaElement.append(textoElement, botonesDiv);
    fondoElement.appendChild(ventanaElement);

    document.body.appendChild(fondoElement);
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
        const email = document.getElementById("email");

        const respuesta = await fetch("/panel-admin/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email.value, contraseña: contraseña.value })
        });

        if (respuesta.ok) {
            window.location.href = "/panel-admin/productos";
        } else {
            Toastify({
                text: "Usuario o contraseña incorrectos",
                duration: 3000,
                backgroundColor: "#e74c3c"
            }).showToast();
            email.value = "";
            contraseña.value = "";
        }
    });
};

if (btnAutocompletar){
    btnAutocompletar.addEventListener("click", () => {
        const contraseña = document.getElementById("password");
        const email = document.getElementById("email");

        email.value = "admin@admin.com";
        contraseña.value = "admin123";
    });
};