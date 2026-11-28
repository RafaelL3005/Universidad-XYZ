
const db = require('../config/db');

// Obtener todos los estudiantes
const obtenerTodos = (callback) => {
    db.query('SELECT * FROM estudiantes', callback);
};

// Obtener un estudiante por su ID
const obtenerPorId = (id, callback) => {
    db.query(
        'SELECT * FROM estudiantes WHERE id = ?',
        [id],
        callback
    );
};

// Registrar un estudiante
const crear = (estudiante, callback) => {
    const { codigo, nombres, apellidos, correo, carrera } = estudiante;

    db.query(
        'INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES (?, ?, ?, ?, ?)',
        [codigo, nombres, apellidos, correo, carrera],
        callback
    );
};

// Actualizar un estudiante
const actualizar = (id, estudiante, callback) => {
    const { codigo, nombres, apellidos, correo, carrera } = estudiante;

    db.query(
        'UPDATE estudiantes SET codigo = ?, nombres = ?, apellidos = ?, correo = ?, carrera = ? WHERE id = ?',
        [codigo, nombres, apellidos, correo, carrera, id],
        callback
    );
};

// Eliminar un estudiante
const eliminar = (id, callback) => {
    db.query(
        'DELETE FROM estudiantes WHERE id = ?',
        [id],
        callback
    );
};

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};
