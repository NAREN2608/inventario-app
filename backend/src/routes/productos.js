// src/routes/productos.js
const router = require('express').Router();
const ctrl = require('../controllers/productosController');
const { verificarToken, soloAdmin, usuarioActivo } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/categorias',    verificarToken, usuarioActivo, ctrl.listarCategorias);
router.get('/',              verificarToken, usuarioActivo, ctrl.listarProductos);
router.get('/:id',           verificarToken, usuarioActivo, ctrl.obtenerProducto);
router.post('/',             verificarToken, soloAdmin, upload.single('foto'), ctrl.crearProducto);
router.put('/:id',           verificarToken, soloAdmin, upload.single('foto'), ctrl.actualizarProducto);
router.delete('/:id',        verificarToken, soloAdmin, ctrl.eliminarProducto);

module.exports = router;
