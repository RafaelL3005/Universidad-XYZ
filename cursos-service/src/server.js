const app = require('./app');
const db = require('./config/db');

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Microservicio de cursos ejecutándose en el puerto ${PORT}`);
});