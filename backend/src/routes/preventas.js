const router = require('express').Router();
const ctrl = require('../controllers/preventasController');
const { verificarToken, soloAdmin } = require('../middleware/auth');

router.get('/', verificarToken, soloAdmin, ctrl.listarPreVentas);
router.patch('/:id/estado', verificarToken, soloAdmin, ctrl.actualizarEstadoPreVenta);

module.exports = router;
