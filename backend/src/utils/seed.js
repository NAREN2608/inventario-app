// src/utils/seed.js
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed de base de datos...');

  const rolAdmin = await prisma.rol.upsert({
    where: { nombre: 'admin' },
    update: {},
    create: { nombre: 'admin', descripcion: 'Administrador con acceso total' },
  });

  const rolTrabajador = await prisma.rol.upsert({
    where: { nombre: 'trabajador' },
    update: {},
    create: { nombre: 'trabajador', descripcion: 'Trabajador solo registro de ventas' },
  });

  const negocio = await prisma.negocio.upsert({
    where: { slug: 'demo' },
    update: { nombre: 'Negocio Demo', activo: true },
    create: { nombre: 'Negocio Demo', slug: 'demo' },
  });

  console.log('Roles y negocio creados:', rolAdmin.nombre, rolTrabajador.nombre, negocio.slug);

  const passwordHash = await bcrypt.hash('admin123', 12);
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@empresa.com' },
    update: { negocioId: negocio.id },
    create: {
      nombre: 'Administrador',
      email: 'admin@empresa.com',
      passwordHash,
      rolId: rolAdmin.id,
      negocioId: negocio.id,
    },
  });

  const passwordTrabajador = await bcrypt.hash('trabajador123', 12);
  const trabajador = await prisma.usuario.upsert({
    where: { email: 'juan@empresa.com' },
    update: { negocioId: negocio.id },
    create: {
      nombre: 'Juan Perez',
      email: 'juan@empresa.com',
      passwordHash: passwordTrabajador,
      rolId: rolTrabajador.id,
      negocioId: negocio.id,
    },
  });

  console.log('Usuarios creados:', admin.email, trabajador.email);

  const productos = [
    { nombre: 'Agua mineral 500ml', precioCompra: 500, pctGanancia: 60, stock: 50, categoria: 'Bebidas' },
    { nombre: 'Gaseosa Cola 350ml', precioCompra: 800, pctGanancia: 50, stock: 30, categoria: 'Bebidas' },
    { nombre: 'Papas fritas 40g', precioCompra: 600, pctGanancia: 67, stock: 40, categoria: 'Snacks' },
    { nombre: 'Chocolate barra 50g', precioCompra: 900, pctGanancia: 55, stock: 25, categoria: 'Dulces' },
    { nombre: 'Chicles pack x5', precioCompra: 300, pctGanancia: 100, stock: 60, categoria: 'Dulces' },
  ];

  for (const [index, p] of productos.entries()) {
    const precioVenta = parseFloat((p.precioCompra * (1 + p.pctGanancia / 100)).toFixed(2));
    const data = {
      nombre: p.nombre,
      precioCompra: p.precioCompra,
      pctGanancia: p.pctGanancia,
      precioVenta,
      stock: p.stock,
      categoria: p.categoria,
      negocioId: negocio.id,
    };

    const producto = await prisma.producto.upsert({
      where: { id: index + 1 },
      update: data,
      create: data,
    });

    const movimientos = await prisma.movimientoInventario.count({
      where: { productoId: producto.id, tipo: 'ENTRADA', notas: 'Stock inicial (seed)' },
    });

    if (movimientos === 0) {
      await prisma.movimientoInventario.create({
        data: {
          productoId: producto.id,
          tipo: 'ENTRADA',
          cantidad: p.stock,
          notas: 'Stock inicial (seed)',
        },
      });
    }
  }

  console.log('Productos de ejemplo creados');

  const rutas = [
    { id: 1, nombre: 'Ruta Centro', zona: 'Centro y comercio', empleado: 'Juan Perez', dia: 'Lunes' },
    { id: 2, nombre: 'Ruta Norte', zona: 'Norte residencial', empleado: 'Juan Perez', dia: 'Miercoles' },
    { id: 3, nombre: 'Ruta Sur', zona: 'Sur y periferia', empleado: 'Juan Perez', dia: 'Viernes' },
  ];

  for (const ruta of rutas) {
    const { id, ...rest } = ruta;
    const data = { ...rest, negocioId: negocio.id };
    await prisma.ruta.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    });
  }

  console.log('Rutas de ejemplo creadas');

  const clienteData = {
    nombre: 'Maria Garcia',
    telefono: '3001234567',
    email: 'maria@email.com',
    direccion: 'Calle 10 #12-30',
    rutaId: 1,
    negocioId: negocio.id,
    notas: 'Cliente frecuente',
  };

  await prisma.cliente.upsert({
    where: { id: 1 },
    update: clienteData,
    create: { id: 1, ...clienteData },
  });

  console.log('Cliente de ejemplo creado');
  console.log('\nSeed completado exitosamente.');
  console.log('   Admin:      admin@empresa.com     / admin123');
  console.log('   Trabajador: juan@empresa.com      / trabajador123');
  console.log('   Catalogo:   /catalogo/demo');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
