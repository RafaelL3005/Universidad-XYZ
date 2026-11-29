
const db = require('../config/db');

// Obtener todos los cursos
const obtenerTodos = (callback) => {
    db.query('SELECT * FROM cursos', callback);
};

// Obtener un curso por ID
const obtenerPorId = (id, callback) => {
    db.query(
        'SELECT * FROM cursos WHERE id = ?',
        [id],
        callback
    );
};

// Registrar un curso
const crear = (curso, callback) => {
    const { codigo, nombre, creditos, docente } = curso;

    db.query(
        'INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES (?, ?, ?, ?)',
        [codigo, nombre, creditos, docente],
        callback
    );
};

// Actualizar un curso
const actualizar = (id, curso, callback) => {
    const { codigo, nombre, creditos, docente } = curso;

    db.query(
        'UPDATE cursos SET codigo = ?, nombre = ?, creditos = ?, docente = ? WHERE id = ?',
        [codigo, nombre, creditos, docente, id],
        callback
    );
};

// Eliminar un curso
const eliminar = (id, callback) => {
    db.query(
        'DELETE FROM cursos WHERE id = ?',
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
