const prisma = require('../models/prisma');

async function obtenerCatalogo(req, res, next) {
  try {
    const negocio = await prisma.negocio.findUnique({
      where: { slug: req.params.slug },
      select: { id: true, nombre: true, slug: true, activo: true },
    });

    if (!negocio || !negocio.activo) {
      return res.status(404).json({ error: 'Catalogo no encontrado' });
    }

    const productos = await prisma.producto.findMany({
      where: {
        negocioId: negocio.id,
        activo: true,
        stock: { gt: 0 },
      },
      select: {
        id: true,
        nombre: true,
        fotoUrl: true,
        precioVenta: true,
        stock: true,
        categoria: true,
      },
      orderBy: { nombre: 'asc' },
    });

    res.json({ negocio, productos });
  } catch (err) {
    next(err);
  }
}

async function crearPreVenta(req, res, next) {
  try {
    const { slug, nombreCliente, telefono, direccion, notas, items } = req.body;

    if (!slug || !nombreCliente || !items?.length) {
      return res.status(400).json({ error: 'Catalogo, cliente e items son requeridos' });
    }

    const negocio = await prisma.negocio.findUnique({ where: { slug } });
    if (!negocio || !negocio.activo) {
      return res.status(404).json({ error: 'Catalogo no encontrado' });
    }

    const preventa = await prisma.$transaction(async (tx) => {
      let total = 0;
      const detalles = [];

      for (const item of items) {
        const producto = await tx.producto.findUnique({
          where: { id: parseInt(item.productoId) },
        });

        if (!producto || !producto.activo || producto.negocioId !== negocio.id) {
          throw Object.assign(new Error('Uno de los productos no esta disponible'), { status: 400 });
        }

        const cantidad = parseInt(item.cantidad);
        if (!cantidad || cantidad <= 0) {
          throw Object.assign(new Error('Cantidad invalida'), { status: 400 });
        }

        const precioUnit = parseFloat(producto.precioVenta);
        total += precioUnit * cantidad;
        detalles.push({ productoId: producto.id, cantidad, precioUnit });
      }

      return tx.preVenta.create({
        data: {
          negocioId: negocio.id,
          nombreCliente: nombreCliente.trim(),
          telefono: telefono?.trim() || null,
          direccion: direccion?.trim() || null,
          notas: notas?.trim() || null,
          total: parseFloat(total.toFixed(2)),
          detalles: { create: detalles },
        },
        include: {
          detalles: {
            include: { producto: { select: { id: true, nombre: true } } },
          },
          negocio: { select: { nombre: true, slug: true } },
        },
      });
    });

    res.status(201).json(preventa);
  } catch (err) {
    next(err);
  }
}

module.exports = { obtenerCatalogo, crearPreVenta };
