// src/controllers/dashboardController.js
const prisma = require('../models/prisma');
const { negocioWhere } = require('../utils/tenant');

// GET /api/dashboard/resumen
async function resumen(req, res, next) {
  try {
    const hoy = new Date();
    const inicioDia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const tenantWhere = negocioWhere(req);
    const productoWhere = { activo: true, ...tenantWhere };
    const ventaWhere = { ...tenantWhere };

    const [
      totalProductos,
      stockBajo,
      ventasHoy,
      ventasMes,
      totalClientes,
      valorInventario,
    ] = await Promise.all([
      // Total productos activos
      prisma.producto.count({ where: productoWhere }),

      // Productos con stock bajo (< 5)
      prisma.producto.count({ where: { ...productoWhere, stock: { lt: 5 } } }),

      // Ventas del día
      prisma.venta.aggregate({
        where: { ...ventaWhere, creadoEn: { gte: inicioDia } },
        _sum: { total: true, gananciaTotal: true },
        _count: { id: true },
      }),

      // Ventas del mes
      prisma.venta.aggregate({
        where: { ...ventaWhere, creadoEn: { gte: inicioMes } },
        _sum: { total: true, gananciaTotal: true },
        _count: { id: true },
      }),

      // Total clientes
      prisma.cliente.count({ where: tenantWhere }),

      // Valor total del inventario
      prisma.producto.aggregate({
        where: productoWhere,
        _sum: { precioVenta: true },
      }),
    ]);

    // Calcular valor real del inventario (precio_venta * stock)
    const productos = await prisma.producto.findMany({
      where: productoWhere,
      select: { precioVenta: true, precioCompra: true, stock: true },
    });

    let valorInventarioVenta = 0;
    let valorInventarioCosto = 0;
    for (const p of productos) {
      valorInventarioVenta += parseFloat(p.precioVenta) * p.stock;
      valorInventarioCosto += parseFloat(p.precioCompra) * p.stock;
    }

    // Últimas 5 ventas
    const ultimasVentas = await prisma.venta.findMany({
      where: ventaWhere,
      take: 5,
      orderBy: { creadoEn: 'desc' },
      include: {
        usuario: { select: { nombre: true } },
        cliente: { select: { nombre: true } },
        detalles: { select: { cantidad: true } },
      },
    });

    res.json({
      inventario: {
        totalProductos,
        stockBajo,
        valorVenta: parseFloat(valorInventarioVenta.toFixed(2)),
        valorCosto: parseFloat(valorInventarioCosto.toFixed(2)),
        gananciaLatente: parseFloat((valorInventarioVenta - valorInventarioCosto).toFixed(2)),
      },
      ventasHoy: {
        cantidad: ventasHoy._count.id,
        total: parseFloat((ventasHoy._sum.total || 0).toString()),
        ganancia: parseFloat((ventasHoy._sum.gananciaTotal || 0).toString()),
      },
      ventasMes: {
        cantidad: ventasMes._count.id,
        total: parseFloat((ventasMes._sum.total || 0).toString()),
        ganancia: parseFloat((ventasMes._sum.gananciaTotal || 0).toString()),
      },
      totalClientes,
      ultimasVentas,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { resumen };
