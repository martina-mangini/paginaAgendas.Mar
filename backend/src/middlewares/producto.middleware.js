const validarIdProducto = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(id) || !Number.isInteger(Number(id))) {
        const error = new Error("El id debe ser un numero entero valido");
        error.status = 400;
        return next(error);
    }

    next();
};

const validarCrearProducto = (req, res, next) => {
    const { nombre, categoria, precio, descripcion } = req.body;

    if (!nombre || !nombre.trim()) {
        const error = new Error("El nombre es obligatorio");
        error.status = 400;
        return next(error);
    }

    if (!categoria || !categoria.trim()) {
        const error = new Error("La categoria es obligatoria");
        error.status = 400;
        return next(error);
    }

    if (!precio || isNaN(precio) || Number(precio) <= 0) {
        const error = new Error("El precio debe ser un numero mayor a 0");
        error.status = 400;
        return next(error);
    }

    if (!descripcion || !descripcion.trim()) {
        const error = new Error("La descripcion es obligatoria");
        error.status = 400;
        return next(error);
    }

    if (!req.file) {
        const error = new Error("La imagen es obligatoria");
        error.status = 400;
        return next(error);
    }

    next();
};

const validarModificarProducto = (req, res, next) => {
    const { nombre, precio } = req.body;

    if (nombre !== undefined && !nombre.trim()) {
        const error = new Error("El nombre no puede estar vacío");
        error.status = 400;
        return next(error);
    }

    if (precio !== undefined && (isNaN(precio) || Number(precio) <= 0)) {
        const error = new Error("El precio debe ser un número mayor a 0");
        error.status = 400;
        return next(error);
    }

    next();
};

module.exports = {
    validarIdProducto,
    validarCrearProducto,
    validarModificarProducto
};
