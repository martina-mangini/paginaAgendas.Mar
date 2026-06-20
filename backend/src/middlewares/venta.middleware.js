const validarIdVenta = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(id) || !Number.isInteger(Number(id))) {
        const error = new Error("El id debe ser un numero entero valido");
        error.status = 400;
        return next(error);
    }

    next();
};

const validarCrearVenta = (req, res, next) => {
    const { fecha, nombre_usuario, precio_total, productos } = req.body;

    if (!fecha || !fecha.trim()) {
        const error = new Error("La fecha es obligatoria");
        error.status = 400;
        return next(error);
    }

    if (!nombre_usuario || !nombre_usuario.trim()) {
        const error = new Error("El nombre de usuario es obligatorio");
        error.status = 400;
        return next(error);
    }

    if (!precio_total || isNaN(precio_total) || Number(precio_total) <= 0) {
        const error = new Error("El precio total debe ser un numero mayor a 0");
        error.status = 400;
        return next(error);
    }

    if (!productos || !Array.isArray(productos) || productos.length === 0) {
        const error = new Error("La venta debe contener al menos un producto");
        error.status = 400;
        return next(error);
    }

    next();
};

module.exports = {
    validarIdVenta,
    validarCrearVenta
};
