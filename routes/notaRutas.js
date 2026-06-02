const express = require('express')
const router = express.Router()

const NotaController = require('../controllers/notaController')

router.post('/crearNota', NotaController.crearNota)

router.get('/obtenerNotas', NotaController.obtenerNotas)

router.get('/obtenerNota/:id', NotaController.obtenerNotaEspecifica)

router.put('/actualizarNota/:id', NotaController.actualizarNota)

router.delete('/eliminarNota/:id', NotaController.eliminarNota)

module.exports = router