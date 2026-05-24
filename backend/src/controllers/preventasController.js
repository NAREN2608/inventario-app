const prisma = require('../models/prisma');
const { negocioWhere } = require('../utils/tenant');

async function listarPreVentas(req, res, next) {
  try {
    const { estado } = req.query;
    const where = negocioWhere(req);
    if (estado) where.estado = estado;

    const preventas = await prisma.preVenta.findMany({
      where,
      include: {
        detalles: {
          include: { producto: { select: { id: true, nombre: true, fotoUrl: true } } },
        },
      },
      orderBy: { creadoEn: 'desc' },
    });

    res.json(preventas);
  } catch (err) {
    next(err);
  }
}

async function actualizarEstadoPreVenta(req, res, next) {
  try {
    const { estado } = req.body;
    const estados = ['PENDIENTE', 'CONFIRMADA', 'CANCELADA'];
    if (!estados.includes(estado)) {
      return res.status(400).json({ error: 'Estado invalido' });
    }

    const actual = await prisma.preVenta.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!actual || (req.usuario?.negocioId && actual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Preventa no encontrada' });
    }

    const preventa = await prisma.preVenta.update({
      where: { id: parseInt(req.params.id) },
      data: { estado },
      include: {
        detalles: {
          include: { producto: { select: { id: true, nombre: true } } },
        },
      },
    });

    res.json(preventa);
  } catch (err) {
    next(err);
  }
}

module.exports = { listarPreVentas, actualizarEstadoPreVenta };
