
const express = require('express');
const db = require('./config/db');

const cursoRoutes = require('./routes/cursoRoutes');

const app = express();

// Permitir recibir datos JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Cursos funcionando correctamente',
        servicio: 'Cursos',
        estado: 'Activo'
    });
});

// Rutas del microservicio
app.use('/api/cursos', cursoRoutes);

// Puerto del servidor
const PORT = 3002;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Microservicio de cursos ejecutándose en el puerto ${PORT}`);
});
