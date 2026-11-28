
const Estudiante = require('../models/estudiante');

// Listar todos los estudiantes
const listar = (req, res) => {
    Estudiante.obtenerTodos((error, resultados) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al consultar estudiantes' });
        }

        res.json(resultados);
    });
};

// Buscar estudiante por ID
const buscarPorId = (req, res) => {
    const { id } = req.params;

    Estudiante.obtenerPorId(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al consultar el estudiante' });
        }

        if (resultado.length === 0) {
            return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
        }

        res.json(resultado[0]);
    });
};

// Registrar estudiante
const registrar = (req, res) => {
    const estudiante = req.body;

    Estudiante.crear(estudiante, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al registrar estudiante' });
        }

        res.status(201).json({
            mensaje: 'Estudiante registrado correctamente',
            id: resultado.insertId
        });
    });
};

// Actualizar estudiante
const actualizar = (req, res) => {
    const { id } = req.params;
    const estudiante = req.body;

    Estudiante.actualizar(id, estudiante, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al actualizar estudiante' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
        }

        res.json({ mensaje: 'Estudiante actualizado correctamente' });
    });
};

// Eliminar estudiante
const eliminar = (req, res) => {
    const { id } = req.params;

    Estudiante.eliminar(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al eliminar estudiante' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
        }

        res.json({ mensaje: 'Estudiante eliminado correctamente' });
    });
};

module.exports = {
    listar,
    buscarPorId,
    registrar,
    actualizar,
    eliminar
};
