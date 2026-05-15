const divCarrito = document.getElementById("contenedor-carrito");

function traerProductos() {

    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];

    carrito.forEach(producto => {
        console.log(producto)
        const instancia = Producto.createFromJsonString(producto);
        divCarrito.appendChild(instancia.createHtmlElement());
    });

}

traerProductos();