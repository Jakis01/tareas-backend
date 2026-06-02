const { model, Schema } = require('mongoose')

const tareaSchema = new Schema({
    tituloTarea: String,
    descripcionTarea: String,
    categoriaTarea: String,
    prioridadTarea: String,
    completada: {
        type: Boolean,
        default: false
    },
    timestamp: {
        type: Number,
        default: Date.now
    }
})

module.exports = model('Tareas', tareaSchema)