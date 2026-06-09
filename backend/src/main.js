// 1. Import / require
const express = require("express");

//importacion routers
const productoRouter = require("./routes/productos.routes.js")
const ventaRouter = require("./routes/venta.routes.js");
const adminRouter = require("./routes/admin.routes.js")
// 2.Inicializacion
const app = express();

// DB - Usando metodo de sequelize
// const conexion = new Sequelize("backend", "root", "", {host: "127.0.0.1", dialect: "mysql", port:"3306"});

// DB - Conexion string
// '{dialect}://{usuario}:{contraseña}@{host}:{puerto}/{nombreDB}'
// 'mysql://root:@localhost:3306/backend'
//const conexion = new Sequelize(process.env.DB_URI);

//CONECTAR CON BD - PRESINCIBLE -> solo sirve para verificar la conexion correcta
// (async () => {
//     try {
//         await conexion.authenticate();
//         console.log("Conexion exitosa a la BD");
//     } catch(error) {
//         console.error("No se pudo conectar a la base de datos", error);
//     }
// })();
//seteo motor de vistas
app.set("view engine", "ejs"); 
//indico de donde sacar las vistas
app.set("views", "./views");
//disponibilizo la carpeta public
app.use(express.static("./public"));

//Config
app.use(express.json());

//Rutas
app.use("/productos", productoRouter);
app.use("/ventas", ventaRouter);
app.use("/panel-admin", adminRouter);


// MODELO - ENTIDAD
// Producto -> { id, nombre, categoria, precio, activo, descripcion, imagen }
// id -> autoIncrement: true, unique: true, allowNull: false, primaryKey: true (PARA LAS VENTAS O PEDIDOS)

// const ProductoModel = conexion.define("Producto", {
//     id: {
//         type: DataTypes.INTEGER,
//         unique: true, 
//         primaryKey: true,
//     },
//     nombre: {
//         type: DataTypes.STRING,
//     },
//     categoria: {
//         type: DataTypes.STRING,
//     },
//     precio: {
//         type: DataTypes.INTEGER,
//     },
//     activo: {
//         type: DataTypes.BOOLEAN,
//     },
//     descripcion: {
//         type: DataTypes.STRING,
//     },
//     imagen: {
//         type: DataTypes.STRING,
//     }
// });

// //SINCRONIZAR MODELO CON BD
// (async () => {
//     await ProductoModel.sync();
// })();

// app.get("/productos", async (req, res) => {
//     const productos = await ProductoModel.findAll();
//     res.send(productos);
// });

// app.get("/productos/:id", async (req, res) => {
//     const producto = await ProductoModel.findByPk(req.params.id);
//     res.send(producto);
// });

// app.post("/productos", async (req, res) => {

//     const id = req.body.id;
//     const nombre = req.body.nombre;
//     const categoria = req.body.categoria;
//     const precio = req.body.precio;
//     const activo = req.body.activo;
//     const descripcion = req.body.descripcion;
//     const imagen = req.body.imagen;

//     const productoCreado = await ProductoModel.create({
//         id: id,
//         nombre: nombre,
//         categoria: categoria,
//         precio: precio,
//         activo: activo,
//         descripcion: descripcion,
//         imagen: imagen,
//     });

//     if (productoCreado) {
//         res.status(200).json({ Result: "Producto cargado en la BD correctamente" });
//     }
// });

// app.put("/productos/:id", async (req, res) => {
    
//     const {nombre,categoria,precio,activo,descripcion,imagen} = req.body;
//     const {id} = req.params;

//     const modificado = await ProductoModel.update(
//         {nombre,categoria,precio,activo,descripcion,imagen},
//         {where: {id} }
//     );

//     if (modificado[0] > 0) {
//         res.status(200).json({ Result: "Modificacion exitosa" });
//     } else {
//         res.status(404).json({ Error: "El producto no fue modificado. ID invalido." });
//     }
// });

// app.delete("/productos/:id", async (req, res) => {
//     const {id} = req.params;

//     const eliminado = await ProductoModel.destroy({where: {id} });

//     if (eliminado) {
//         res.status(200).json({ Result: "Producto eliminado correctamente" });
//     } else {
//         res.status(404).json({ Error: "No se pudo eliminar. Producto no valido" });
//     }
// });

// app.delete("/productos/:id/estado", async (req, res) => {

//     const {activo} = req.body;
//     const {id} = req.params;

//     const modificado = await ProductoModel.update( {activo}, {where: {id} } );

//     if (modificado) {
//         res.status(200).json({ Result: "Cambio de estado realizado correctamente" });
//     } else {
//         res.status(400).json({ Error: "No se pudo modificar estado. Ingreso no valido" });
//     }
// });

app.listen(3000, () => {
    console.log("Se levanto el servidor")
});
