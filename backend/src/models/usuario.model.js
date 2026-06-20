const conexion = require("../db/sequelize.js");
const { DataTypes } = require("sequelize");

const UsuarioModel = conexion.define("Usuario", {
    email: {
        type: DataTypes.STRING,
    },
    contraseña: {
        type: DataTypes.STRING,
    }
});

(async () => {
    await UsuarioModel.sync();
})();

module.exports = UsuarioModel;
