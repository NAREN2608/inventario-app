// src/routes/ventas.js
const router = require('express').Router();
const ctrl = require('../controllers/ventasController');
const { verificarToken, soloAdmin, usuarioActivo } = require('../middleware/auth');

router.post('/',    verificarToken, usuarioActivo, ctrl.crearVenta);
router.get('/',     verificarToken, soloAdmin,     ctrl.listarVentas);
router.get('/:id',  verificarToken, usuarioActivo, ctrl.obtenerVenta);

module.exports = router;
