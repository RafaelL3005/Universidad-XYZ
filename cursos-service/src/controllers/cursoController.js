
const Curso = require('../models/curso');

// Listar todos los cursos
const listar = (req, res) => {
    Curso.obtenerTodos((error, resultados) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al consultar cursos' });
        }

        res.json(resultados);
    });
};

// Buscar curso por ID
const buscarPorId = (req, res) => {
    const { id } = req.params;

    Curso.obtenerPorId(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al consultar el curso' });
        }

        if (resultado.length === 0) {
            return res.status(404).json({ mensaje: 'Curso no encontrado' });
        }

        res.json(resultado[0]);
    });
};

// Registrar curso
const registrar = (req, res) => {
    const curso = req.body;

    Curso.crear(curso, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al registrar curso' });
        }

        res.status(201).json({
            mensaje: 'Curso registrado correctamente',
            id: resultado.insertId
        });
    });
};

// Actualizar curso
const actualizar = (req, res) => {
    const { id } = req.params;
    const curso = req.body;

    Curso.actualizar(id, curso, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al actualizar curso' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Curso no encontrado' });
        }

        res.json({ mensaje: 'Curso actualizado correctamente' });
    });
};

// Eliminar curso
const eliminar = (req, res) => {
    const { id } = req.params;

    Curso.eliminar(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al eliminar curso' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Curso no encontrado' });
        }

        res.json({ mensaje: 'Curso eliminado correctamente' });
    });
};

module.exports = {
    listar,
    buscarPorId,
    registrar,
    actualizar,
    eliminar
};
