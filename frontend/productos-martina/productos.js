// ------------------ INPUT SUMADOR ------------------

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("btn-mas")) {
        let input = e.target.parentElement.querySelector(".cantidad");
        input.value = parseInt(input.value) + 1;
    }

    if (e.target.classList.contains("btn-menos")) {
        let input = e.target.parentElement.querySelector(".cantidad");
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    }
});


// ------------------ HELPERS ------------------

function agruparEnTandas(array, tamaño) {
    let resultado = [];

    for (let i = 0; i < array.length; i += tamaño) {
        resultado.push(array.slice(i, i + tamaño));
    }

    return resultado;
}


// ------------------ RENDER CARRUSEL ------------------

const estadosCarrusel = {}; // guarda índice actual por carrusel

function renderCarrusel(productos, contenedor, paginacion, carouselId) {

    const grupos = agruparEnTandas(productos, 3);

    contenedor.innerHTML = "";
    paginacion.innerHTML = "";

    estadosCarrusel[carouselId] = 0;

    grupos.forEach((grupo, index) => {

        let active = index === 0 ? "active" : "";

        let slide = `
        <div class="carousel-item ${active}">
            <div class="row justify-content-center g-4">
        `;

        grupo.forEach((producto) => {

            slide += `
            <div class="col-12 col-md-4">
                <div class="card h-100 shadow-sm">

                    <img src="${producto.imagen}" class="card-img-top">

                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title">${producto.nombre}</h5>
                        <h6>$${producto.precio}</h6>
                        <p class="card-text">${producto.descripcion}</p>

                        <div class="input-group mb-3 mt-auto">
                            <button class="btn btn-outline-secondary btn-menos">-</button>
                            <input type="text" class="form-control text-center cantidad" value="0" readonly>
                            <button class="btn btn-outline-secondary btn-mas">+</button>
                        </div>

                        <button class="btn btn-outline-secondary">
                            <i class="bi bi-cart-plus"></i>
                        </button>

                    </div>
                </div>
            </div>
            `;
        });

        slide += `</div></div>`;
        contenedor.innerHTML += slide;
    });

    // ---------------- PAGINACION SOLO FLECHAS ----------------

    paginacion.innerHTML = `
        <li class="page-item">
            <a class="page-link" href="#" id="prev-${carouselId}">
                <i class="bi bi-chevron-left"></i>
            </a>
        </li>

        <li class="page-item">
            <a class="page-link" href="#" id="next-${carouselId}">
                <i class="bi bi-chevron-right"></i>
            </a>
        </li>
    `;

    const carousel = document.getElementById(carouselId);
    const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carousel);

    const prevBtn = document.getElementById(`prev-${carouselId}`);
    const nextBtn = document.getElementById(`next-${carouselId}`);

    function updateState(newIndex) {
        estadosCarrusel[carouselId] = newIndex;
    }

    prevBtn.addEventListener("click", (e) => {
        e.preventDefault();

        let current = estadosCarrusel[carouselId];

        if (current > 0) {
            current--;
            bsCarousel.to(current);
            updateState(current);
        }
    });

    nextBtn.addEventListener("click", (e) => {
        e.preventDefault();

        let current = estadosCarrusel[carouselId];

        if (current < grupos.length - 1) {
            current++;
            bsCarousel.to(current);
            updateState(current);
        }
    });

    // sincroniza si se mueve con swipe o auto
    carousel.addEventListener("slid.bs.carousel", (e) => {
        updateState(e.to);
    });
}


// ------------------ FETCH PRODUCTOS ------------------

const contenedorAgendas = document.getElementById("contenedor-agendas");
const contenedorEscolares = document.getElementById("contenedor-escolares");

const pagAgendas = document.getElementById("pagination-agendas");
const pagEscolares = document.getElementById("pagination-escolares");

fetch("productos.json")
.then(res => res.json())
.then((productos) => {

    const agendas = productos.filter(p => p.categoria === "agendas");
    const escolares = productos.filter(p => p.categoria === "escolares");

    renderCarrusel(agendas, contenedorAgendas, pagAgendas, "carousel-agendas");
    renderCarrusel(escolares, contenedorEscolares, pagEscolares, "carousel-escolares");

});