const cantidadMostrar = obtenerCantidadMostrar();;
let indiceAgendas = 0;
let indiceUtiles = 0;

let productosAgendas = [];
let productosUtiles = [];

const divUtiles = document.getElementById("contenedor-utiles");
const divAgendas = document.getElementById("contenedor-agendas");

async function obtenerBaseDeDatos() {
    const respuesta = await fetch("../json/productos.json");
    const datos = await respuesta.json();
    const arrayObjProductos = datos.map((producto) => {
        return Producto.createFromJsonString(producto)
    })  
    return arrayObjProductos;
}

async function filtrarProductosPorCategoriaYActivo(totalProductos, categoria) {

    const productosFiltrados = totalProductos.filter((producto) => {
        return (producto.categoria === categoria && producto.activo === true);
    })

    return productosFiltrados;
}

async function cargaInicial() {
    const productos = await obtenerBaseDeDatos();

    productosAgendas = await filtrarProductosPorCategoriaYActivo(productos, "agendas");
    productosUtiles = await filtrarProductosPorCategoriaYActivo(productos, "utiles");

    console.log(productosAgendas)

    mostrarProductos("contenedor-utiles", productosUtiles, cantidadMostrar, indiceUtiles);
    mostrarProductos("contenedor-agendas", productosAgendas, cantidadMostrar, indiceAgendas);
}

cargaInicial();

async function mostrarProductos(ubicacion, listaProductos, cantidad, inicio){
    const divProductos = document.getElementById(ubicacion);
    divProductos.replaceChildren();

    const fin = inicio + cantidad;
    for(let i = inicio; i < fin; i++){
        const divProducto = listaProductos[i].createHtmlElement();
        divProductos.append(divProducto);
    }
};

const btnSiguienteAgendas = document.getElementById("btn-siguiente-agendas");
const btnAnteriorAgendas = document.getElementById("btn-anterior-agendas");

btnSiguienteAgendas.addEventListener("click", () => {
    if (indiceAgendas + cantidadMostrar < productosAgendas.length){
        indiceAgendas += cantidadMostrar;

        mostrarProductos("contenedor-agendas", productosAgendas, cantidadMostrar, indiceAgendas);
    }
});

btnAnteriorAgendas.addEventListener("click", () => {
    if (indiceAgendas > 0) {
        indiceAgendas -= cantidadMostrar;

        mostrarProductos("contenedor-agendas", productosAgendas, cantidadMostrar, indiceAgendas);
    }
});

const btnSiguienteUtiles = document.getElementById("btn-siguiente-utiles");
const btnAnteriorUtiles = document.getElementById("btn-anterior-utiles");

btnSiguienteUtiles.addEventListener("click", () => {
    if (indiceUtiles + cantidadMostrar < productosUtiles.length){
        indiceUtiles += cantidadMostrar;

        mostrarProductos("contenedor-utiles", productosUtiles, cantidadMostrar, indiceUtiles);
    }
});

btnAnteriorUtiles.addEventListener("click", () => {
    if (indiceUtiles> 0) {
        indiceUtiles -= cantidadMostrar;

        mostrarProductos("contenedor-utiles", productosUtiles, cantidadMostrar, indiceUtiles);
    }
});

const botonInicio = document.querySelector(".btn-inicio");

if (botonInicio) {
    botonInicio.addEventListener("click", () => {
        advertenciaVolverInicioModal();
    });
}

function obtenerCantidadMostrar(){

    if(window.innerWidth <= 768){
        return 1;
    }else{
        return 3;
    }
}

window.addEventListener("resize", () => {

    mostrarProductos(
        "contenedor-agendas",
        productosAgendas,
        obtenerCantidadMostrar(),
        indiceAgendas
    )

    mostrarProductos(
        "contenedor-utiles",
        productosUtiles,
        obtenerCantidadMostrar(),
        indiceUtiles
    )
})