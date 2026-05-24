// src/controllers/clientesController.js
const prisma = require('../models/prisma');
const { negocioWhere, negocioData } = require('../utils/tenant');

// GET /api/clientes
async function listarClientes(req, res, next) {
  try {
    const { q } = req.query;

    const where = negocioWhere(req);
    if (q) {
      where.OR = [
        { nombre: { contains: q } },
        { telefono: { contains: q } },
        { email: { contains: q } },
        { direccion: { contains: q } },
      ];
    }

    const clientes = await prisma.cliente.findMany({
      where,
      include: {
        ruta: { select: { id: true, nombre: true, zona: true, empleado: true, dia: true } },
      },
      orderBy: { nombre: 'asc' },
    });

    res.json(clientes);
  } catch (err) {
    next(err);
  }
}

// GET /api/clientes/:id
async function obtenerCliente(req, res, next) {
  try {
    const cliente = await prisma.cliente.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        ruta: true,
        ventas: {
          include: {
            detalles: {
              include: { producto: { select: { id: true, nombre: true } } }
            }
          },
          orderBy: { creadoEn: 'desc' },
          take: 10,
        },
      },
    });

    if (!cliente || (req.usuario?.negocioId && cliente.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json(cliente);
  } catch (err) {
    next(err);
  }
}

// POST /api/clientes
async function crearCliente(req, res, next) {
  try {
    const { nombre, telefono, email, direccion, rutaId, notas } = req.body;

    if (!nombre) return res.status(400).json({ error: 'El nombre del cliente es requerido' });

    if (rutaId && req.usuario?.negocioId) {
      const ruta = await prisma.ruta.findUnique({ where: { id: parseInt(rutaId) } });
      if (!ruta || ruta.negocioId !== req.usuario.negocioId) {
        return res.status(404).json({ error: 'Ruta no encontrada' });
      }
    }

    const cliente = await prisma.cliente.create({
      data: {
        nombre: nombre.trim(),
        telefono: telefono?.trim() || null,
        email: email?.toLowerCase().trim() || null,
        direccion: direccion?.trim() || null,
        rutaId: rutaId ? parseInt(rutaId) : null,
        ...negocioData(req),
        notas: notas?.trim() || null,
      },
      include: { ruta: true },
    });

    res.status(201).json(cliente);
  } catch (err) {
    next(err);
  }
}

// PUT /api/clientes/:id
async function actualizarCliente(req, res, next) {
  try {
    const { id } = req.params;
    const { nombre, telefono, email, direccion, rutaId, notas } = req.body;

    const data = {};
    if (nombre) data.nombre = nombre.trim();
    if (telefono !== undefined) data.telefono = telefono?.trim() || null;
    if (email !== undefined) data.email = email?.toLowerCase().trim() || null;
    if (direccion !== undefined) data.direccion = direccion?.trim() || null;
    if (rutaId !== undefined) data.rutaId = rutaId ? parseInt(rutaId) : null;
    if (notas !== undefined) data.notas = notas?.trim() || null;

    const actual = await prisma.cliente.findUnique({ where: { id: parseInt(id) } });
    if (!actual || (req.usuario?.negocioId && actual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    if (rutaId && req.usuario?.negocioId) {
      const ruta = await prisma.ruta.findUnique({ where: { id: parseInt(rutaId) } });
      if (!ruta || ruta.negocioId !== req.usuario.negocioId) {
        return res.status(404).json({ error: 'Ruta no encontrada' });
      }
    }

    const cliente = await prisma.cliente.update({
      where: { id: parseInt(id) },
      data,
      include: { ruta: true },
    });

    res.json(cliente);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/clientes/:id
async function eliminarCliente(req, res, next) {
  try {
    const actual = await prisma.cliente.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!actual || (req.usuario?.negocioId && actual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    await prisma.cliente.delete({
      where: { id: parseInt(req.params.id) }
    });

    res.json({ mensaje: 'Cliente eliminado' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listarClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
};
