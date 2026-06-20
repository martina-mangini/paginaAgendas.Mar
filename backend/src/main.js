// 1. Import / require
const express = require("express");
const cors = require("cors");

//importacion routers
const productoRouter = require("./routes/productos.routes.js")
const ventaRouter = require("./routes/venta.routes.js");
const adminRouter = require("./routes/admin.routes.js")
const relaciones = require("./relaciones");

const errorHandler = require("./middlewares/errorHandler");

// 2.Inicializacion
const app = express();

//seteo motor de vistas
app.set("view engine", "ejs");
//indico de donde sacar las vistas
app.set("views", "./views");
//disponibilizo la carpeta public
app.use(express.static("./public"));

//Config
app.use(express.json());

//CORS -> el origin debería ser variable de entorno?
app.use(cors({ origin: "http://127.0.0.1:5500" }));

//Rutas
app.use("/productos", productoRouter);
app.use("/ventas", ventaRouter);
app.use("/panel-admin", adminRouter);

//Manejo de errores (debe ir al final)
app.use(errorHandler);

app.listen(3000, () => {
    console.log("Se levanto el servidor")
});
