
const mysql = require('mysql2');

// Crear la conexión con la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root123',
    database: 'db_estudiantes'
});

// Comprobar la conexión
db.connect((error) => {
    if (error) {
        console.error('Error al conectar con MySQL:', error.message);
        return;
    }

    console.log('Conexión a MySQL establecida correctamente');
});

module.exports = db;
