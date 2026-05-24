// src/middleware/auth.js
const jwt = require('jsonwebtoken');
const prisma = require('../models/prisma');

/**
 * Verifica que el token JWT sea válido y adjunta el usuario al request.
 */
async function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await prisma.usuario.findUnique({
      where: { id: payload.userId },
      include: { rol: true, negocio: true },
    });

    if (!usuario || !usuario.activo) {
      return res.status(401).json({ error: 'Usuario no válido o inactivo' });
    }

    req.usuario = usuario;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

/**
 * Verifica que el usuario tenga el rol de administrador.
 */
function soloAdmin(req, res, next) {
  if (req.usuario?.rol?.nombre !== 'admin') {
    return res.status(403).json({ error: 'Acceso restringido a administradores' });
  }
  next();
}

/**
 * Permite acceso a admin y trabajador.
 */
function usuarioActivo(req, res, next) {
  const rolesPermitidos = ['admin', 'trabajador'];
  if (!rolesPermitidos.includes(req.usuario?.rol?.nombre)) {
    return res.status(403).json({ error: 'No tienes permisos para esta acción' });
  }
  next();
}

module.exports = { verificarToken, soloAdmin, usuarioActivo };
