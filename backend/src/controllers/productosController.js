// src/controllers/productosController.js
const prisma = require('../models/prisma');
const fs = require('fs');
const path = require('path');
const { negocioWhere, negocioData } = require('../utils/tenant');

// Calcula precio de venta = precio_compra * (1 + pct_ganancia / 100)
function calcularPrecioVenta(precioCompra, pctGanancia) {
  return parseFloat((precioCompra * (1 + pctGanancia / 100)).toFixed(2));
}

// GET /api/productos
async function listarProductos(req, res, next) {
  try {
    const { q, categoria, soloActivos = 'true', pagina = '1', limite = '50' } = req.query;

    const where = negocioWhere(req);
    if (soloActivos === 'true') where.activo = true;
    if (categoria) where.categoria = { contains: categoria };
    if (q) {
      where.nombre = { contains: q };
    }

    const skip = (parseInt(pagina) - 1) * parseInt(limite);

    const [productos, total] = await Promise.all([
      prisma.producto.findMany({
        where,
        orderBy: { nombre: 'asc' },
        skip,
        take: parseInt(limite),
      }),
      prisma.producto.count({ where }),
    ]);

    res.json({
      data: productos,
      total,
      pagina: parseInt(pagina),
      totalPaginas: Math.ceil(total / parseInt(limite)),
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/productos/:id
async function obtenerProducto(req, res, next) {
  try {
    const producto = await prisma.producto.findUnique({
      where: { id: parseInt(req.params.id) },
    });

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (err) {
    next(err);
  }
}

// POST /api/productos
async function crearProducto(req, res, next) {
  try {
    const { nombre, precioCompra, pctGanancia, stock, categoria } = req.body;

    if (!nombre || precioCompra === undefined || pctGanancia === undefined) {
      return res.status(400).json({ error: 'Nombre, precio de compra y % de ganancia son requeridos' });
    }

    const pc = parseFloat(precioCompra);
    const pg = parseFloat(pctGanancia);

    if (isNaN(pc) || pc < 0) return res.status(400).json({ error: 'Precio de compra inválido' });
    if (isNaN(pg) || pg < 0) return res.status(400).json({ error: 'Porcentaje de ganancia inválido' });

    const precioVenta = calcularPrecioVenta(pc, pg);
    let fotoUrl = null;

    if (req.file) {
      fotoUrl = `/uploads/${req.file.filename}`;
    }

    const producto = await prisma.producto.create({
      data: {
        nombre: nombre.trim(),
        fotoUrl,
        precioCompra: pc,
        pctGanancia: pg,
        precioVenta,
        stock: parseInt(stock) || 0,
        categoria: categoria?.trim() || null,
        ...negocioData(req),
      },
    });

    // Registrar movimiento si hay stock inicial
    if (producto.stock > 0) {
      await prisma.movimientoInventario.create({
        data: {
          productoId: producto.id,
          tipo: 'ENTRADA',
          cantidad: producto.stock,
          notas: 'Stock inicial',
        },
      });
    }

    res.status(201).json(producto);
  } catch (err) {
    next(err);
  }
}

// PUT /api/productos/:id
async function actualizarProducto(req, res, next) {
  try {
    const { id } = req.params;
    const { nombre, precioCompra, pctGanancia, stock, categoria, activo } = req.body;

    const productoActual = await prisma.producto.findUnique({
      where: { id: parseInt(id) }
    });

    if (!productoActual || (req.usuario?.negocioId && productoActual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const data = {};
    if (nombre) data.nombre = nombre.trim();
    if (activo !== undefined) data.activo = activo;
    if (categoria !== undefined) data.categoria = categoria?.trim() || null;

    if (req.file) {
      // Eliminar foto anterior si existe
      if (productoActual.fotoUrl) {
        const fotoAnterior = path.join(__dirname, '../..', productoActual.fotoUrl);
        if (fs.existsSync(fotoAnterior)) fs.unlinkSync(fotoAnterior);
      }
      data.fotoUrl = `/uploads/${req.file.filename}`;
    }

    const pc = precioCompra !== undefined ? parseFloat(precioCompra) : parseFloat(productoActual.precioCompra);
    const pg = pctGanancia !== undefined ? parseFloat(pctGanancia) : parseFloat(productoActual.pctGanancia);

    if (precioCompra !== undefined || pctGanancia !== undefined) {
      data.precioCompra = pc;
      data.pctGanancia = pg;
      data.precioVenta = calcularPrecioVenta(pc, pg);
    }

    // Manejo de ajuste de stock
    if (stock !== undefined) {
      const nuevoStock = parseInt(stock);
      const diferencia = nuevoStock - parseInt(productoActual.stock);

      data.stock = nuevoStock;

      if (diferencia !== 0) {
        await prisma.movimientoInventario.create({
          data: {
            productoId: parseInt(id),
            tipo: diferencia > 0 ? 'ENTRADA' : 'SALIDA',
            cantidad: Math.abs(diferencia),
            notas: 'Ajuste manual de inventario',
          },
        });
      }
    }

    const producto = await prisma.producto.update({
      where: { id: parseInt(id) },
      data,
    });

    res.json(producto);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/productos/:id (soft delete)
async function eliminarProducto(req, res, next) {
  try {
    const { id } = req.params;

    await prisma.producto.update({
      where: { id: parseInt(id) },
      data: { activo: false },
    });

    res.json({ mensaje: 'Producto desactivado correctamente' });
  } catch (err) {
    next(err);
  }
}

// GET /api/productos/categorias
async function listarCategorias(req, res, next) {
  try {
    const categorias = await prisma.producto.findMany({
      where: { categoria: { not: null }, activo: true, ...negocioWhere(req) },
      select: { categoria: true },
      distinct: ['categoria'],
      orderBy: { categoria: 'asc' },
    });

    res.json(categorias.map(c => c.categoria));
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  listarCategorias,
};
