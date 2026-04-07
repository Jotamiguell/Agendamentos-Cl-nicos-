const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');

router.post('/cadastro', AuthController.registrar);
router.post('/login', AuthController.login);
router.get('/usuarios', AuthController.listar);
router.post('/agendar', AuthController.agendar);
router.get('/agendamentos', AuthController.listarAgendamentos);

module.exports = router;