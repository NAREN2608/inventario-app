// src/routes/dashboard.js
const router = require('express').Router();
const ctrl = require('../controllers/dashboardController');
const { verificarToken, soloAdmin } = require('../middleware/auth');

router.get('/resumen', verificarToken, soloAdmin, ctrl.resumen);

module.exports = router;
