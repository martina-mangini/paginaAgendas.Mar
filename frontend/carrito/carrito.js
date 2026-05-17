const divCarrito = document.getElementById("contenedor-carrito");
const divDetalleCompra = document.getElementById("detalle_compra");
const totalElement = document.createElement("p");
const btnComprar = document.getElementById("btn_comprar");
let totalGeneral = 0;

function traerProductos() {

    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];

    carrito.forEach(producto => {
        const instancia = Producto.createFromJsonString(producto);
        instancia.cantidad = producto.cantidad;
        totalGeneral += producto.precio * producto.cantidad;
        divCarrito.appendChild(instancia.createCartHtmlElement());
    });

    totalElement.textContent = `Total General: $${totalGeneral}`;
    divDetalleCompra.appendChild(totalElement);
}

btnComprar.addEventListener("click", () => {
    localStorage.setItem("totalCompra", totalGeneral);
    window.location.replace("../ticket/index.html");
});

traerProductos();