const bcrypt = require("bcryptjs");
const Usuario = require("../models/usuario.model");

const crearUsuarioDB = async (email, contraseña) => {
    const hash = await bcrypt.hash(contraseña, 10);
    return await Usuario.create({ email, contraseña: hash });
};

const buscarUsuarioPorEmailDB = async (email) => {
    return await Usuario.findOne({ where: { email } });
};

module.exports = {
    crearUsuarioDB,
    buscarUsuarioPorEmailDB
};
