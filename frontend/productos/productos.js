class Producto{
    id;
    nombre;
    categoria;
    precio;
    activo;
    descripcion;
    imagen;
    cantidad;

    constructor(id, nombre, categoria, precio, activo, descripcion, imagen){
        if (typeof id === "number"){
            this.id = id;
        } else{
            throw new Error("Error");
        }

        if (typeof nombre === "string"){
            this.nombre = nombre;
        } else{
            throw new Error("Error");
        }

        if (typeof categoria === "string"){
            this.categoria = categoria;
        } else{
            throw new Error("Error");
        }

        if (typeof precio === "number"){
            this.precio = precio;
        } else{
            throw new Error("Error");
        }

        if (typeof activo === "boolean"){
            this.activo = activo;
        } else{
            throw new Error("Error");
        }

        if (typeof descripcion === "string"){
            this.descripcion = descripcion;
        } else{
            throw new Error("Error");
        }  
        
        if (typeof imagen === "string"){
            this.imagen = imagen;
        } else{
            throw new Error("Error");
        }

        this.cantidad = 0;
    }

    toJsonString(){
        return JSON.stringify(this);
    }

    static createFromJsonString(productoJson){
        return new Producto(
            productoJson.id,
            productoJson.nombre,
            productoJson.categoria,
            productoJson.precio,
            productoJson.activo,
            productoJson.descripcion,
            productoJson.imagen
        );
    }

    createHtmlElement(){
        const divProducto = document.createElement("div");
        divProducto.className = "card h-100 shadow-sm border-0";

        const nombreElement = document.createElement("p");
        const precioElement = document.createElement("p");
        const descripcionElement = document.createElement("p");
        const imgElement = document.createElement("img");
        const btnIncrementar = document.createElement("button");
        const btnDisminuir = document.createElement("button");
        const cantidadInput = document.createElement("input");
        const btnAgregar = document.createElement("button");

        divProducto.className = "card-body d-flex flex-column text-center p-2";

        nombreElement.textContent = this.nombre;
        if (document.getElementById("contenedor-agendas") &&
            document.getElementById("contenedor-utiles")) {

            // pagina productos (dos secciones)
            nombreElement.className = "card-title text-truncate m-0";
            nombreElement.style.fontSize = "1rem";

        } else {

            // pagina agendas.html o utiles.html
            nombreElement.className = "card-title m-0";
            nombreElement.style.fontSize = "1.5rem";
        }

        precioElement.textContent = "$" + this.precio;
        precioElement.className = "fw-bold mb-1 mt-1";

        descripcionElement.textContent = this.descripcion;
        descripcionElement.className = "card-text small text-muted mb-2 text-truncate d-none d-md-block";

        imgElement.src = `http://localhost:3000/imagenes/${this.imagen}`;
        imgElement.className = "card-img-top p-2";
        if (document.getElementById("contenedor-agendas") &&
            document.getElementById("contenedor-utiles")) {

            // Página productos (las dos secciones juntas)
            imgElement.width = 100;
            imgElement.style.maxHeight = "160px";

        } else {

            // Página agendas.html o utiles.html
            imgElement.width = 180;
            imgElement.style.maxHeight = "400px";
        }

        imgElement.style.objectFit = "contain";

        const contenedorBotones = document.createElement("div");
        contenedorBotones.className = "input-group input-group-sm mb-2 mt-auto";

        contenedorBotones.style.display = "none";

        btnIncrementar.textContent = "+";
        btnIncrementar.className = "btn btn-outline-secondary";

        btnDisminuir.textContent = "-";
        btnDisminuir.className = "btn btn-outline-secondary";

        btnAgregar.textContent = "Agregar";
        btnAgregar.className = "btn btn-outline-secondary btn-sm w-100";
        btnAgregar.innerHTML = '<i class="bi bi-cart-plus"></i> Agregar';

        cantidadInput.type = "number";
        cantidadInput.min = 0;
        cantidadInput.value = this.cantidad;
        cantidadInput.className = "form-control text-center";

        contenedorBotones.append(btnDisminuir, cantidadInput, btnIncrementar);

        cantidadInput.addEventListener("input", () => {
            cantidadInput.value = cantidadInput.value.replace(/[^0-9]/g, '');
            this.cantidad = parseInt(cantidadInput.value) || 0;
        });

        btnIncrementar.addEventListener("click", () => {
            this.cantidad++; 
            cantidadInput.value = this.cantidad;
        })

        btnDisminuir.addEventListener("click", () => {
            if (this.cantidad > 0) {
                this.cantidad--; 
                cantidadInput.value = this.cantidad; 
            }

            if (this.cantidad === 0) {
                contenedorBotones.style.display = "none";
                btnAgregar.innerHTML = '<i class="bi bi-cart-plus"></i> Agregar';
            }
        })

        btnAgregar.addEventListener("click", () => {
            // Primera vez: mostrar selector de cantidad
            if (contenedorBotones.style.display === "none") {
                contenedorBotones.style.display = "flex";
                this.cantidad = 1;
                cantidadInput.value = 1;
                btnAgregar.innerHTML = '<i class="bi bi-cart-plus"></i> Confirmar';
                return;
            }

            // Segunda vez: agregar al carrito
            if (this.cantidad > 0) {

                Producto.guardar(this);

                Toastify({
                    text: `✔ ${this.nombre} agregado al carrito`,
                    duration: 2000,
                    gravity: "top",
                    position: "center",
                    style: {
                        background: "rgb(184, 141, 224)",
                    }
                }).showToast();

                // Reiniciar
                this.cantidad = 0;
                cantidadInput.value = 0;
                contenedorBotones.style.display = "none";
                btnAgregar.innerHTML = '<i class="bi bi-cart-plus"></i> Agregar';
            }
        });

        divProducto.append(imgElement, nombreElement, precioElement, descripcionElement, contenedorBotones, btnAgregar);

        return divProducto;
    }

    createCartHtmlElement(){
        const divProducto = document.createElement("div");

        const nombreElement = document.createElement("p");
        const precioElement = document.createElement("p");
        const imgElement = document.createElement("img");
        const cantidadElement = document.createElement("p");
        const subtotalElement = document.createElement("p");
        const btnEliminar = document.createElement("button");
        btnEliminar.className = "btn-eliminar";
        const btnIncrementar = document.createElement("button");
        const btnDisminuir = document.createElement("button");
        const contenedorBotones = document.createElement("div");

        nombreElement.textContent = this.nombre;
        precioElement.textContent = "Precio Unitario: $" + this.precio;
        imgElement.src = `http://localhost:3000/imagenes/${this.imagen}`;
        imgElement.width = 100;
        cantidadElement.textContent = `Cantidad: ${this.cantidad}` ;
        subtotalElement.textContent = `Subtotal: $${this.precio * this.cantidad}` ;
        btnEliminar.innerHTML = '<i class="bi bi-trash3-fill"></i>';

        btnEliminar.addEventListener("click", () => {
            const productos = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
    
            const carritoActualizado = productos.filter(p => p.id !== this.id);
            localStorage.setItem("arrayCarrito", JSON.stringify(carritoActualizado));
            totalGeneral -= this.precio * this.cantidad;
            totalElement.textContent = `Total General: $${totalGeneral}`;
            divProducto.remove();

        })

        btnIncrementar.textContent = "+";
        btnIncrementar.className = "btn btn-outline-secondary";
        contenedorBotones.className = "mb-2 mt-auto justify-content-center";

        btnDisminuir.textContent = "-";
        btnDisminuir.className = "btn btn-outline-secondary";

        btnIncrementar.addEventListener("click", () => {
            this.cantidad++; 
            cantidadElement.textContent = `Cantidad: ${this.cantidad}`;
            subtotalElement.textContent = `Subtotal: ${this.precio * this.cantidad}`;
            totalGeneral += this.precio * 1;
            totalElement.textContent = `Total General: $${totalGeneral}`;
            Producto.actualizarLocal(this.id, this.cantidad);
        })

        btnDisminuir.addEventListener("click", () => {
            if (this.cantidad > 0) {
                this.cantidad--; 
                totalGeneral -= this.precio * 1;           
            } 

            if (this.cantidad === 0){
                divProducto.remove();
            }
            cantidadElement.textContent = `Cantidad: ${this.cantidad}`;
            subtotalElement.textContent = `Subtotal: ${this.precio * this.cantidad}`;
            totalElement.textContent = `Total General: $${totalGeneral}`;
            Producto.actualizarLocal(this.id, this.cantidad);
        })

        contenedorBotones.append(btnDisminuir, btnEliminar, btnIncrementar);

        divProducto.append(imgElement, nombreElement, precioElement,cantidadElement,subtotalElement, contenedorBotones);

        return divProducto;
    }

    createCartTableRow(){
    const tr = document.createElement("tr");

    const tdImg = document.createElement("td");
    const imgElement = document.createElement("img");
    imgElement.src = `http://localhost:3000/imagenes/${this.imagen}`;
    imgElement.width = 60;
    imgElement.style.objectFit = "contain";
    tdImg.append(imgElement);

    const tdNombre = document.createElement("td");
    tdNombre.textContent = this.nombre;

    const tdPrecio = document.createElement("td");
    tdPrecio.textContent = `$${this.precio}`;

    const tdCantidad = document.createElement("td");
    const contenedorBotones = document.createElement("div");
    contenedorBotones.className = "d-flex justify-content-center align-items-center gap-2";

    const btnDisminuir = document.createElement("button");
    btnDisminuir.textContent = "-";
    btnDisminuir.className = "btn btn-outline-secondary btn-sm";

    const btnIncrementar = document.createElement("button");
    btnIncrementar.textContent = "+";
    btnIncrementar.className = "btn btn-outline-secondary btn-sm";

    const cantidadSpan = document.createElement("span");
    cantidadSpan.textContent = this.cantidad;
    cantidadSpan.style.minWidth = "24px";
    cantidadSpan.style.display = "inline-block";

    contenedorBotones.append(btnDisminuir, cantidadSpan, btnIncrementar);
    tdCantidad.append(contenedorBotones);

    const tdSubtotal = document.createElement("td");
    tdSubtotal.textContent = `$${this.precio * this.cantidad}`;

    const tdEliminar = document.createElement("td");
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btn btn-sm text-danger";
    btnEliminar.innerHTML = '<i class="bi bi-trash3-fill"></i>';
    tdEliminar.append(btnEliminar);

    btnEliminar.addEventListener("click", () => {
        const productos = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
        localStorage.setItem("arrayCarrito", JSON.stringify(productos.filter(p => p.id !== this.id)));
        totalGeneral -= this.precio * this.cantidad;
        totalElement.textContent = `Total General: $${totalGeneral}`;
        tr.remove();
    });

    btnIncrementar.addEventListener("click", () => {
        this.cantidad++;
        cantidadSpan.textContent = this.cantidad;
        tdSubtotal.textContent = `$${this.precio * this.cantidad}`;
        totalGeneral += this.precio;
        totalElement.textContent = `Total General: $${totalGeneral}`;
        Producto.actualizarLocal(this.id, this.cantidad);
    });

    btnDisminuir.addEventListener("click", () => {
        if (this.cantidad > 1) {
            this.cantidad--;
            cantidadSpan.textContent = this.cantidad;
            tdSubtotal.textContent = `$${this.precio * this.cantidad}`;
            totalGeneral -= this.precio;
            totalElement.textContent = `Total General: $${totalGeneral}`;
            Producto.actualizarLocal(this.id, this.cantidad);
        } else if (this.cantidad === 1) {
            totalGeneral -= this.precio;
            totalElement.textContent = `Total General: $${totalGeneral}`;
            Producto.actualizarLocal(this.id, 0);
            tr.remove();
        }
    });

    tr.append(tdImg, tdNombre, tdPrecio, tdCantidad, tdSubtotal, tdEliminar);
    return tr;
}

    static guardar(producto) {
        const productos = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
    
        const carritoActualizado = productos.find(p => p.id === producto.id);
        
        if (carritoActualizado) {
            carritoActualizado.cantidad += producto.cantidad;
        } 
        if (!carritoActualizado && producto.cantidad > 0) {
            productos.push(producto);
        }
        
        localStorage.setItem("arrayCarrito", JSON.stringify(productos));
    }

    static actualizarLocal(idProducto, nuevaCantidad) {
        const productos = JSON.parse(localStorage.getItem("arrayCarrito")) || [];
        
        if (nuevaCantidad === 0) {
            const carritoActualizado = productos.filter(p => p.id !== idProducto);
            localStorage.setItem("arrayCarrito", JSON.stringify(carritoActualizado));
        } else {
            const producto = productos.find(p => p.id === idProducto);
            if (producto) {
                producto.cantidad = nuevaCantidad;
                localStorage.setItem("arrayCarrito", JSON.stringify(productos));
            }
        }
    }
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

