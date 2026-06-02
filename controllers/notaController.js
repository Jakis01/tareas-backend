const Nota = require('../models/nota')

// CREAR NOTA
const crearNota = async (req, res) => {
    try {

        const {
            tituloNota,
            contenidoNota
        } = req.body

        const nuevaNota = new Nota({
            tituloNota,
            contenidoNota
        })

        await nuevaNota.save()

        res.status(201).json({
            mensaje: 'Nota creada exitosamente'
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al crear la nota'
        })

    }
}


// OBTENER TODAS LAS NOTAS
const obtenerNotas = async (req, res) => {
    try {

        const notas = await Nota.find()

        res.status(200).json(notas)

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al obtener las notas'
        })

    }
}


// OBTENER NOTA POR ID
const obtenerNotaEspecifica = async (req, res) => {
    try {

        const id = req.params.id

        const nota = await Nota.findById(id)

        if (!nota) {

            return res.status(404).json({
                mensaje: 'Nota no encontrada'
            })

        }

        res.status(200).json(nota)

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al obtener la nota'
        })

    }
}


// ACTUALIZAR NOTA
const actualizarNota = async (req, res) => {
    try {

        const id = req.params.id

        const notaActualizada = await Nota.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )

        if (!notaActualizada) {

            return res.status(404).json({
                mensaje: 'Nota no encontrada'
            })

        }

        res.status(200).json({
            mensaje: 'Nota actualizada exitosamente'
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al actualizar la nota'
        })

    }
}


// ELIMINAR NOTA
const eliminarNota = async (req, res) => {
    try {

        const id = req.params.id

        const notaEliminada = await Nota.findByIdAndDelete(id)

        if (!notaEliminada) {

            return res.status(404).json({
                mensaje: 'Nota no encontrada'
            })

        }

        res.status(200).json({
            mensaje: 'Nota eliminada exitosamente'
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al eliminar la nota'
        })

    }
}

module.exports = {
    crearNota,
    obtenerNotas,
    obtenerNotaEspecifica,
    actualizarNota,
    eliminarNota
}