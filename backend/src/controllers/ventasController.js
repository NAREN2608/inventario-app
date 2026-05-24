const prisma = require('../models/prisma');
const { negocioWhere, negocioData } = require('../utils/tenant');

async function crearVenta(req, res, next) {
  try {
    const { clienteId, items, notas, clientRequestId } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Se requiere al menos un producto en la venta' });
    }

    if (clientRequestId) {
      const ventaExistente = await prisma.venta.findUnique({
        where: { clientRequestId },
        include: {
          detalles: {
            include: { producto: { select: { id: true, nombre: true, fotoUrl: true } } },
          },
          usuario: { select: { id: true, nombre: true } },
          cliente: { select: { id: true, nombre: true } },
        },
      });
      if (ventaExistente) {
        if (req.usuario?.negocioId && ventaExistente.negocioId !== req.usuario.negocioId) {
          return res.status(409).json({ error: 'Identificador de venta ya utilizado' });
        }
        return res.status(200).json(ventaExistente);
      }
    }

    const venta = await prisma.$transaction(async (tx) => {
      let totalVenta = 0;
      let gananciaTotal = 0;
      const detalles = [];

      if (clienteId) {
        const cliente = await tx.cliente.findUnique({ where: { id: parseInt(clienteId) } });
        if (!cliente || (req.usuario?.negocioId && cliente.negocioId !== req.usuario.negocioId)) {
          throw Object.assign(new Error('Cliente no encontrado'), { status: 404 });
        }
      }

      for (const item of items) {
        const { productoId, cantidad } = item;

        if (!productoId || !cantidad || cantidad <= 0) {
          throw Object.assign(new Error('Cada item debe tener productoId y cantidad valida'), { status: 400 });
        }

        const producto = await tx.producto.findUnique({
          where: { id: parseInt(productoId) },
        });

        if (!producto || !producto.activo || (req.usuario?.negocioId && producto.negocioId !== req.usuario.negocioId)) {
          throw Object.assign(new Error(`Producto ID ${productoId} no encontrado o inactivo`), { status: 404 });
        }

        if (producto.stock < cantidad) {
          throw Object.assign(
            new Error(`Stock insuficiente para "${producto.nombre}". Disponible: ${producto.stock}`),
            { status: 400 }
          );
        }

        const precioUnit = parseFloat(producto.precioVenta);
        const precioCompra = parseFloat(producto.precioCompra);
        const gananciaUnit = parseFloat(((precioUnit - precioCompra) * cantidad).toFixed(2));
        const subtotal = parseFloat((precioUnit * cantidad).toFixed(2));

        totalVenta += subtotal;
        gananciaTotal += gananciaUnit;

        detalles.push({
          productoId: producto.id,
          cantidad,
          precioUnit,
          gananciaUnit,
        });

        await tx.producto.update({
          where: { id: producto.id },
          data: { stock: { decrement: cantidad } },
        });

        await tx.movimientoInventario.create({
          data: {
            productoId: producto.id,
            tipo: 'SALIDA',
            cantidad,
            notas: 'Venta registrada',
          },
        });
      }

      return tx.venta.create({
        data: {
          usuarioId: req.usuario.id,
          clienteId: clienteId ? parseInt(clienteId) : null,
          ...negocioData(req),
          clientRequestId: clientRequestId || null,
          total: parseFloat(totalVenta.toFixed(2)),
          gananciaTotal: parseFloat(gananciaTotal.toFixed(2)),
          notas: notas?.trim() || null,
          detalles: { create: detalles },
        },
        include: {
          detalles: {
            include: { producto: { select: { id: true, nombre: true, fotoUrl: true } } },
          },
          usuario: { select: { id: true, nombre: true } },
          cliente: { select: { id: true, nombre: true } },
        },
      });
    });

    res.status(201).json(venta);
  } catch (err) {
    next(err);
  }
}

async function listarVentas(req, res, next) {
  try {
    const { fechaDesde, fechaHasta, usuarioId, pagina = '1', limite = '20' } = req.query;
    const where = negocioWhere(req);

    if (fechaDesde || fechaHasta) {
      where.creadoEn = {};
      if (fechaDesde) where.creadoEn.gte = new Date(fechaDesde);
      if (fechaHasta) {
        const hasta = new Date(fechaHasta);
        hasta.setHours(23, 59, 59, 999);
        where.creadoEn.lte = hasta;
      }
    }

    if (usuarioId) where.usuarioId = parseInt(usuarioId);
    const skip = (parseInt(pagina) - 1) * parseInt(limite);

    const [ventas, total] = await Promise.all([
      prisma.venta.findMany({
        where,
        include: {
          usuario: { select: { id: true, nombre: true } },
          cliente: { select: { id: true, nombre: true } },
          detalles: {
            include: { producto: { select: { id: true, nombre: true, fotoUrl: true } } },
          },
        },
        orderBy: { creadoEn: 'desc' },
        skip,
        take: parseInt(limite),
      }),
      prisma.venta.count({ where }),
    ]);

    res.json({
      data: ventas,
      total,
      pagina: parseInt(pagina),
      totalPaginas: Math.ceil(total / parseInt(limite)),
    });
  } catch (err) {
    next(err);
  }
}

async function obtenerVenta(req, res, next) {
  try {
    const venta = await prisma.venta.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        usuario: { select: { id: true, nombre: true } },
        cliente: { select: { id: true, nombre: true } },
        detalles: {
          include: { producto: { select: { id: true, nombre: true, fotoUrl: true } } },
        },
      },
    });

    if (!venta || (req.usuario?.negocioId && venta.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }

    res.json(venta);
  } catch (err) {
    next(err);
  }
}

module.exports = { crearVenta, listarVentas, obtenerVenta };
