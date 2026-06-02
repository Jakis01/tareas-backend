const express = require('express')
const cors = require('cors')
const conexionDB = require('./config/db')

const app = express()

app.use(express.json())
app.use(cors())

conexionDB()

app.get('/api/usuarios', (req, res) => {
    res.json({
        message: '¡Ruta de prueba funcionando correctamente!',
        estado: "OK"
    })
})

const tareaRutas = require('./routes/tareaRutas')
const notaRutas = require('./routes/notaRutas')

app.use('/api', tareaRutas)
app.use('/api', notaRutas)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})