const multer = require("multer");

const middlewareMulter = multer({
    dest: "public/imagenes/",
    limits: {
      fileSize: 1024 * 1024 * 8, // admite hasta 8MB 
    },
    fileFilter: (req, file, callback) => {
        const tiposPermitidos = ["png", "jpg", "jpeg"];

        const tipo = file.mimetype.split("/")[1]; // ej image/png -> extraigo el png

        const esImagenPermitida = tiposPermitidos.includes(tipo);

        if (esImagenPermitida) {
        callback(null, true); // callback que no genera ningun error, el true es de file aceptada
        } else {
        callback(new Error("El archivo no es una imagen válida"), false); // callback que SI genera error, el false es de file denegada
        }
    },
    storage: multer.diskStorage({
        filename: (req, file, callback) => {
        callback(null, `IMG-${Date.now()}.${file.mimetype.split("/")[1]}`); //null de que no envia error, el resto es el filename
        },
        destination: (req, file, callback) => {
        callback(null, "public/imagenes/"); //null de que no envia error, el resto es el destino
        },
    }),
});

module.exports = middlewareMulter;
