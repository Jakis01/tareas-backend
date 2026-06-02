const { Schema, model } = require('mongoose')

const notaSchema = new Schema({
    tituloNota: String,

    contenidoNota: String,

    timestamp: {
        type: Number,
        default: Date.now
    }
})

module.exports = model('Notas', notaSchema)