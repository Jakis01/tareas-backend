const mongoose = require('mongoose')

const conexionDB = async () => {
    try {
        await mongoose.connect('mongodb://admin:admin@ac-kxxkyae-shard-00-00.po5zs4v.mongodb.net:27017,ac-kxxkyae-shard-00-01.po5zs4v.mongodb.net:27017,ac-kxxkyae-shard-00-02.po5zs4v.mongodb.net:27017/?ssl=true&replicaSet=atlas-2d6nga-shard-0&authSource=admin&appName=redSocial')
        console.log('Conexión a la base de datos exitosa')
    } catch (error) {
        console.log(error)
        throw new Error('Error al conectar a la base de datos')
    }
}

module.exports = conexionDB