const router = require('express').Router();
const ctrl = require('../controllers/rutasController');
const { verificarToken, soloAdmin, usuarioActivo } = require('../middleware/auth');

router.get('/', verificarToken, usuarioActivo, ctrl.listarRutas);
router.get('/:id', verificarToken, usuarioActivo, ctrl.obtenerRuta);
router.post('/', verificarToken, soloAdmin, ctrl.crearRuta);
router.put('/:id', verificarToken, soloAdmin, ctrl.actualizarRuta);
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminarRuta);

module.exports = router;
