const API_URL = "http://localhost:3000" // tambien iria como varaible de entorno? y el puerto?
const cantidadMostrar = 3;

let indiceAgendas = 0;
let indiceUtiles = 0;

let productosAgendas = [];
let productosUtiles = [];

async function obtenerBaseDeDatos() {
    const respuesta = await fetch("http://localhost:3000/productos", {
        method: "GET",
    });
    const datos = await respuesta.json();

    return datos.map(producto =>
        Producto.createFromJsonString(producto)
    );
}

async function filtrarProductosPorCategoriaYActivo(totalProductos, categoria) {
    if (totalProductos.length === 0) {
        return [];
    }

    return totalProductos.filter(producto => 
        producto.categoria === categoria && producto.activo === true
    );
}

async function cargaInicial() {

    const productos = await obtenerBaseDeDatos();

    productosAgendas = await filtrarProductosPorCategoriaYActivo(
        productos,
        "agendas"
    );

    productosUtiles = await filtrarProductosPorCategoriaYActivo(
        productos,
        "utiles"
    );

    console.log("Agendas a mostrar:", productosAgendas);
    console.log("Utiles a mostrar:", productosUtiles);

    if (document.getElementById("contenedor-agendas")) {
        mostrarProductos(
            "contenedor-agendas",
            productosAgendas,
            cantidadMostrar,
            indiceAgendas
        );
    }

    if (document.getElementById("contenedor-utiles")) {
        mostrarProductos(
            "contenedor-utiles",
            productosUtiles,
            cantidadMostrar,
            indiceUtiles
        );
    }
}

cargaInicial();

function mostrarProductos(ubicacion, listaProductos, cantidad, inicio) {

    const divProductos = document.getElementById(ubicacion);

    if (!divProductos) return;

    divProductos.replaceChildren();

    const fin = inicio + cantidad;

    for (let i = inicio; i < fin; i++) {

        if (!listaProductos[i]) {
            break;
        }

        const divProducto = listaProductos[i].createHtmlElement();
        divProductos.append(divProducto);
    }
}

/* BOTONES AGENDAS */

const btnSiguienteAgendas =
    document.getElementById("btn-siguiente-agendas");

const btnAnteriorAgendas =
    document.getElementById("btn-anterior-agendas");

if (btnSiguienteAgendas) {

    btnSiguienteAgendas.addEventListener("click", () => {

        if (
            indiceAgendas + cantidadMostrar <
            productosAgendas.length
        ) {

            indiceAgendas += cantidadMostrar;

            mostrarProductos(
                "contenedor-agendas",
                productosAgendas,
                cantidadMostrar,
                indiceAgendas
            );
        }
    });
}

if (btnAnteriorAgendas) {

    btnAnteriorAgendas.addEventListener("click", () => {

        if (indiceAgendas > 0) {

            indiceAgendas -= cantidadMostrar;

            mostrarProductos(
                "contenedor-agendas",
                productosAgendas,
                cantidadMostrar,
                indiceAgendas
            );
        }
    });
}

/* BOTONES UTILES */

const btnSiguienteUtiles =
    document.getElementById("btn-siguiente-utiles");

const btnAnteriorUtiles =
    document.getElementById("btn-anterior-utiles");

if (btnSiguienteUtiles) {

    btnSiguienteUtiles.addEventListener("click", () => {

        if (
            indiceUtiles + cantidadMostrar <
            productosUtiles.length
        ) {

            indiceUtiles += cantidadMostrar;

            mostrarProductos(
                "contenedor-utiles",
                productosUtiles,
                cantidadMostrar,
                indiceUtiles
            );
        }
    });
}

if (btnAnteriorUtiles) {

    btnAnteriorUtiles.addEventListener("click", () => {

        if (indiceUtiles > 0) {

            indiceUtiles -= cantidadMostrar;

            mostrarProductos(
                "contenedor-utiles",
                productosUtiles,
                cantidadMostrar,
                indiceUtiles
            );
        }
    });
}

/* BOTON INICIO */

const botonInicio =
    document.querySelector(".btn-inicio");

if (botonInicio) {

    botonInicio.addEventListener("click", () => {
        advertenciaVolverInicioModal();
    });
}