const express = require('express')
const router = express.Router()

const TareaController = require('../controllers/tareaController')

// Crear tarea
router.post('/crearTarea', TareaController.crearTarea)

// Obtener todas las tareas
router.get('/obtenerTareas', TareaController.obtenerTarea)

// Obtener tarea específica
router.get('/obtenerTarea/:id', TareaController.obtenerTareaEspecifica)

// Actualizar tarea
router.put('/actualizarTarea/:id', TareaController.actualizarTarea)

// Eliminar tarea
router.delete('/eliminarTarea/:id', TareaController.eliminarTarea)

module.exports = router
