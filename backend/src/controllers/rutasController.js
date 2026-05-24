const prisma = require('../models/prisma');
const { negocioWhere, negocioData } = require('../utils/tenant');

async function listarRutas(req, res, next) {
  try {
    const { q, soloActivas = 'true' } = req.query;
    const where = negocioWhere(req);

    if (soloActivas === 'true') where.activa = true;
    if (q) {
      where.OR = [
        { nombre: { contains: q } },
        { zona: { contains: q } },
        { empleado: { contains: q } },
      ];
    }

    const rutas = await prisma.ruta.findMany({
      where,
      include: {
        _count: { select: { clientes: true } },
      },
      orderBy: { nombre: 'asc' },
    });

    res.json(rutas);
  } catch (err) {
    next(err);
  }
}

async function obtenerRuta(req, res, next) {
  try {
    const ruta = await prisma.ruta.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        clientes: { orderBy: { nombre: 'asc' } },
      },
    });

    if (!ruta || (req.usuario?.negocioId && ruta.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Ruta no encontrada' });
    }
    res.json(ruta);
  } catch (err) {
    next(err);
  }
}

async function crearRuta(req, res, next) {
  try {
    const { nombre, zona, empleado, dia, descripcion } = req.body;
    if (!nombre?.trim()) {
      return res.status(400).json({ error: 'El nombre de la ruta es requerido' });
    }

    const ruta = await prisma.ruta.create({
      data: {
        nombre: nombre.trim(),
        zona: zona?.trim() || null,
        empleado: empleado?.trim() || null,
        dia: dia?.trim() || null,
        descripcion: descripcion?.trim() || null,
        ...negocioData(req),
      },
    });

    res.status(201).json(ruta);
  } catch (err) {
    next(err);
  }
}

async function actualizarRuta(req, res, next) {
  try {
    const { nombre, zona, empleado, dia, descripcion, activa } = req.body;
    const data = {};

    if (nombre !== undefined) data.nombre = nombre.trim();
    if (zona !== undefined) data.zona = zona?.trim() || null;
    if (empleado !== undefined) data.empleado = empleado?.trim() || null;
    if (dia !== undefined) data.dia = dia?.trim() || null;
    if (descripcion !== undefined) data.descripcion = descripcion?.trim() || null;
    if (activa !== undefined) data.activa = Boolean(activa);

    const actual = await prisma.ruta.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!actual || (req.usuario?.negocioId && actual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Ruta no encontrada' });
    }

    const ruta = await prisma.ruta.update({
      where: { id: parseInt(req.params.id) },
      data,
    });

    res.json(ruta);
  } catch (err) {
    next(err);
  }
}

async function eliminarRuta(req, res, next) {
  try {
    const actual = await prisma.ruta.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!actual || (req.usuario?.negocioId && actual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Ruta no encontrada' });
    }

    await prisma.ruta.update({
      where: { id: parseInt(req.params.id) },
      data: { activa: false },
    });

    res.json({ mensaje: 'Ruta desactivada' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listarRutas,
  obtenerRuta,
  crearRuta,
  actualizarRuta,
  eliminarRuta,
};
