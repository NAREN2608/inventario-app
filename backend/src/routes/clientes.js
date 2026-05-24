// src/routes/clientes.js
const router = require('express').Router();
const ctrl = require('../controllers/clientesController');
const { verificarToken, soloAdmin, usuarioActivo } = require('../middleware/auth');

router.get('/',      verificarToken, usuarioActivo, ctrl.listarClientes);
router.get('/:id',   verificarToken, usuarioActivo, ctrl.obtenerCliente);
router.post('/',     verificarToken, soloAdmin, ctrl.crearCliente);
router.put('/:id',   verificarToken, soloAdmin, ctrl.actualizarCliente);
router.delete('/:id',verificarToken, soloAdmin, ctrl.eliminarCliente);

module.exports = router;
