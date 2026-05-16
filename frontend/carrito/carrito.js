const divCarrito = document.getElementById("contenedor-carrito");
const divDetalleCompra = document.getElementById("detalle_compra");

function traerProductos() {

    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
    let totalGeneral = 0;

    carrito.forEach(producto => {
        const instancia = Producto.createFromJsonString(producto);
        instancia.cantidad = producto.cantidad;
        totalGeneral += producto.precio * producto.cantidad;
        divCarrito.appendChild(instancia.createCartHtmlElement());
    });

    const totalElement = document.createElement("p");
    totalElement.textContent = `Total General: $${totalGeneral}`;
    divDetalleCompra.appendChild(totalElement);
}


traerProductos();