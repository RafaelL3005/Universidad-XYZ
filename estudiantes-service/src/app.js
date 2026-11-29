const express = require('express');
const estudianteRoutes = require('./routes/estudianteRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Estudiantes funcionando correctamente',
        servicio: 'Estudiantes',
        estado: 'Activo'
    });
});

app.use('/api/estudiantes', estudianteRoutes);

module.exports = app;