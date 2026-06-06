const { Sequelize } = require("sequelize");

const conexion = new Sequelize(process.env.DB_URI);

(async () => {
    try {
        await conexion.authenticate();
        console.log("Conexion exitosa a la BD");
    } catch(error) {
        console.error("No se pudo conectar a la base de datos", error);
    }
})();

//exporto la conexion para usarla desde models
module.exports = conexion;