
require('dotenv').config();

const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Gateway de Universidad XYZ funcionando correctamente',
        servicio: 'API Gateway',
        estado: 'Activo'
    });
});

app.use('/api/estudiantes', createProxyMiddleware({
    target: 'http://estudiantes-service:3001',
    changeOrigin: true,
    pathRewrite: (path) => `/api/estudiantes${path}`
}));

app.use('/api/cursos', createProxyMiddleware({
    target: 'http://cursos-service:3002',
    changeOrigin: true,
    pathRewrite: (path) => `/api/cursos${path}`
}));

app.listen(PORT, () => {
    console.log(`API Gateway ejecutándose en el puerto ${PORT}`);
});
