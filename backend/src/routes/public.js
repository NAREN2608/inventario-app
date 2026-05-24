const router = require('express').Router();
const ctrl = require('../controllers/publicController');

router.get('/catalogo/:slug', ctrl.obtenerCatalogo);
router.post('/preventas', ctrl.crearPreVenta);

module.exports = router;
