
const express = require('express');
const db = require('./config/db');

const app = express();

// Permite recibir datos en formato JSON
app.use(express.json());

// Ruta principal para comprobar el servicio
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Estudiantes funcionando correctamente',
        servicio: 'Estudiantes',
        estado: 'Activo'
    });
});

// Puerto del servidor
const PORT = 3001;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Microservicio de estudiantes ejecutándose en el puerto ${PORT}`);
});
