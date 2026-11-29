
const express = require('express');
const router = express.Router();

const cursoController = require('../controllers/cursoController');

// Listar todos los cursos
router.get('/', cursoController.listar);

// Buscar un curso por ID
router.get('/:id', cursoController.buscarPorId);

// Registrar un curso
router.post('/', cursoController.registrar);

// Actualizar un curso
router.put('/:id', cursoController.actualizar);

// Eliminar un curso
router.delete('/:id', cursoController.eliminar);

module.exports = router;
