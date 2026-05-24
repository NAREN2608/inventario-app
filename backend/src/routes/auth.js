// src/routes/auth.js
const router = require('express').Router();
const ctrl = require('../controllers/authController');
const { verificarToken, soloAdmin } = require('../middleware/auth');

router.post('/login',                         ctrl.login);
router.post('/registrar-negocio',             ctrl.registrarNegocio);
router.get('/me',   verificarToken,           ctrl.me);
router.post('/usuarios', verificarToken, soloAdmin, ctrl.crearUsuario);
router.get('/usuarios',  verificarToken, soloAdmin, ctrl.listarUsuarios);
router.patch('/usuarios/:id', verificarToken, soloAdmin, ctrl.actualizarUsuario);

module.exports = router;
