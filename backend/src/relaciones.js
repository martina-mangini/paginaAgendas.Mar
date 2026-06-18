const Venta = require("./models/venta.model");
const Producto = require("./models/producto.model");
const VentaProducto = require("./models/venta_producto.model");

// muchos a muchos con modelo
Venta.belongsToMany(Producto, { 
    through: VentaProducto,      //la conexion entre Venta y Producto pasa por la tabla VentaProducto
    foreignKey: "venta_id",      //la columna que apunta al modelo actual (Venta) se llama venta_id en la tabla intermedia
    otherKey: "producto_id",     //la columna que apunta al otro modelo (Producto) se llama producto_id en la tabla intermedia
    as: "DetalledeArticulos"
});

Producto.belongsToMany(Venta, { 
    through: VentaProducto,
    foreignKey: "producto_id",
    otherKey: "venta_id"
});

module.exports = { Venta, Producto, VentaProducto };
