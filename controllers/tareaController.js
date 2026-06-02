const Tarea = require('../models/tarea')

const fs = require('fs')
const path = require('path')

//CREAR TAREA
const crearTarea = async (req, res) => {
    try {
        const {tituloTarea, 
            descripcionTarea, 
            categoriaTarea, 
            prioridadTarea} = req.body
        
        const nuevaTarea = new Tarea({
    tituloTarea,
    descripcionTarea,
    categoriaTarea,
    prioridadTarea,
        })

        await nuevaTarea.save()

        res.status(201).json({mensaje: 'Tarea creada exitosamente'})
    } catch (error) {
        console.error(error)
        res.status(500).json({mensaje: 'Error al crear la tarea'})
    }
        }


// OBTENER TODAS LAS TAREAS
const obtenerTarea = async (req, res) => {
    try {

        const tareas = await Tarea.find()

        res.status(200).json(tareas)

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al obtener las tareas'
        })

    }
}


// OBTENER TAREA POR ID
const obtenerTareaEspecifica = async (req, res) => {
    try {

        const id = req.params.id

        const tarea = await Tarea.findById(id)

        if (!tarea) {

            return res.status(404).json({
                mensaje: 'Tarea no encontrada'
            })

        }

        res.status(200).json(tarea)

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al obtener la tarea'
        })

    }
}


// ACTUALIZAR TAREA
const actualizarTarea = async (req, res) => {
    try {

        const id = req.params.id

        const tareaActualizada = await Tarea.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )

        if (!tareaActualizada) {

            return res.status(404).json({
                mensaje: 'Tarea no encontrada'
            })

        }

        res.status(200).json({
            mensaje: 'Tarea actualizada exitosamente'
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al actualizar la tarea'
        })

    }
}

// ELIMINAR TAREA
const eliminarTarea = async (req, res) => {
    try {

        const id = req.params.id

        const tareaEliminada = await Tarea.findByIdAndDelete(id)

        if (!tareaEliminada) {

            return res.status(404).json({
                mensaje: 'Tarea no encontrada'
            })

        }

        res.status(200).json({
            mensaje: 'Tarea eliminada exitosamente'
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            mensaje: 'Error al eliminar la tarea'
        })

    }
}

module.exports = {
    crearTarea,
    obtenerTarea,
    obtenerTareaEspecifica,
    actualizarTarea,
    eliminarTarea
}