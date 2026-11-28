
const express = require('express');
const db = require('./config/db');

const estudianteRoutes = require('./routes/estudianteRoutes');

const app = express();

// Permitir recibir datos JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Estudiantes funcionando correctamente',
        servicio: 'Estudiantes',
        estado: 'Activo'
    });
});

// Rutas del microservicio
app.use('/api/estudiantes', estudianteRoutes);

// Puerto del servidor
const PORT = 3001;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Microservicio de estudiantes ejecutándose en el puerto ${PORT}`);
});
