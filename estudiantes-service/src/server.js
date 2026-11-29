const app = require('./app');
const db = require('./config/db');

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Microservicio de estudiantes ejecutándose en el puerto ${PORT}`);
});