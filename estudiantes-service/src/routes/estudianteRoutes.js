
const express = require('express');
const router = express.Router();

const estudianteController = require('../controllers/estudianteController');

// Listar todos los estudiantes
router.get('/', estudianteController.listar);

// Buscar un estudiante por ID
router.get('/:id', estudianteController.buscarPorId);

// Registrar un estudiante
router.post('/', estudianteController.registrar);

// Actualizar un estudiante
router.put('/:id', estudianteController.actualizar);

// Eliminar un estudiante
router.delete('/:id', estudianteController.eliminar);

module.exports = router;
