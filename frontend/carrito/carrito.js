const divCarrito = document.getElementById("contenedor-carrito");
const divDetalleCompra = document.getElementById("detalle_compra");
const totalElement = document.getElementById("totalGeneral");
const btnComprar = document.getElementById("boton_comprar");
let totalGeneral = 0;


function traerProductos() {

    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];

        carrito.forEach(producto => {
            const instancia = Producto.createFromJsonString(producto);
            instancia.cantidad = producto.cantidad;
            totalGeneral += producto.precio * producto.cantidad;
            divCarrito.appendChild(instancia.createCartTableRow());
        });

    totalElement.textContent = `Total General: $${totalGeneral}`;
    divDetalleCompra.appendChild(totalElement);
}

btnComprar.addEventListener("click", () => {
    advertenciaFinalizarCompraModal();
});

traerProductos();

function advertenciaFinalizarCompraModal(){
    const fondoElement = document.createElement("div");
    fondoElement.id = "contenedor-ventana-modal";

    const ventanaElement = document.createElement("div");
    ventanaElement.id = "ventana-modal";

    const textoElement = document.createElement("p");
    textoElement.textContent = "Desea finalizar la compra?"

    const finalizarBtn = document.createElement("button");
    finalizarBtn.textContent = "Finalizar";
    finalizarBtn.className = "btn-modal";

    const cancelarBtn = document.createElement("button");
    cancelarBtn.textContent = "Cancelar";
    cancelarBtn.className = "btn-modal";

    // finalizarBtn.addEventListener("click", () => {
    //     localStorage.setItem("totalCompra", totalGeneral);
    //     window.location.replace("../ticket/index.html");
    // })

    finalizarBtn.addEventListener("click", async () => {
        const carrito = JSON.parse(localStorage.getItem("arrayCarrito"));
        const usuario = localStorage.getItem("usuario");

        const fechaHoy = new Date().toLocaleString();

        const productosParaBackend = carrito.map(producto => ({
            id: producto.id,
            cantidad: producto.cantidad,
            precio: producto.precio
        }));

        const payload = {
            fecha: fechaHoy.toLocaleString(),
            nombre_usuario: usuario,
            precio_total: totalGeneral,
            productos: productosParaBackend
        };

        try {
            await fetch("http://localhost:3000/ventas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            localStorage.setItem("totalCompra", totalGeneral);
            window.location.replace("../ticket/index.html");

        } catch (error) {
            console.error("Error al enviar la venta:", error);
        }
    });

    cancelarBtn.addEventListener("click", () => {
        fondoElement.remove();
    })

    ventanaElement.append(textoElement, cancelarBtn, finalizarBtn);
    fondoElement.append(ventanaElement);
    document.body.append(fondoElement);
    
}

function advertenciaVolverInicioModal(){
    const fondoElement = document.createElement("div");
    fondoElement.id = "contenedor-ventana-modal";

    const ventanaElement = document.createElement("div");
    ventanaElement.id = "ventana-modal";

    const textoElement = document.createElement("p");
    textoElement.textContent = "Desea volver a la pagina de inicio? Esto borrara los datos guardados del carrito y nombre ingresado."

    const confirmarBtn = document.createElement("button");
    confirmarBtn.textContent = "Confirmar";
    confirmarBtn.className = "btn-modal";

    const cancelarBtn = document.createElement("button");
    cancelarBtn.textContent = "Cancelar";
    cancelarBtn.className = "btn-modal";

    confirmarBtn.addEventListener("click", () => {
        const nombreUsuario = localStorage.removeItem("usuario");
        const totalCompra = localStorage.removeItem("totalCompra");
        const carrito = localStorage.removeItem("arrayCarrito");
        window.location.replace("../bienvenida/index.html");
    })

    cancelarBtn.addEventListener("click", () => {
        fondoElement.remove();
    })

    ventanaElement.append(textoElement, cancelarBtn, confirmarBtn);
    fondoElement.append(ventanaElement);
    document.body.append(fondoElement);
}

const botonInicio = document.querySelector(".btn-inicio");

botonInicio.addEventListener("click", () => {
    advertenciaVolverInicioModal();
    });