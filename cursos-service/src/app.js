const express = require('express');
const cursoRoutes = require('./routes/cursoRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Cursos funcionando correctamente',
        servicio: 'Cursos',
        estado: 'Activo'
    });
});

app.use('/api/cursos', cursoRoutes);

module.exports = app;