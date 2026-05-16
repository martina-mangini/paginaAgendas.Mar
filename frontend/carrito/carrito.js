const divCarrito = document.getElementById("contenedor-carrito");

function traerProductos() {

    const carrito = JSON.parse(localStorage.getItem("arrayCarrito")) || [];

    carrito.forEach(producto => {
        const instancia = Producto.createFromJsonString(producto);
        instancia.cantidad = producto.cantidad; 
        divCarrito.appendChild(instancia.createCartHtmlElement());
    });

}

traerProductos();