const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../models/prisma');
const { slugify } = require('../utils/tenant');

function generarToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function usuarioPublico(usuario) {
  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol.nombre,
    negocio: usuario.negocio
      ? { id: usuario.negocio.id, nombre: usuario.negocio.nombre, slug: usuario.negocio.slug }
      : null,
  };
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contrasena son requeridos' });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { rol: true, negocio: true },
    });

    if (!usuario || !usuario.activo) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const passwordValida = await bcrypt.compare(password, usuario.passwordHash);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    res.json({
      token: generarToken(usuario.id),
      usuario: usuarioPublico(usuario),
    });
  } catch (err) {
    next(err);
  }
}

async function me(req, res) {
  res.json(usuarioPublico(req.usuario));
}

async function registrarNegocio(req, res, next) {
  try {
    const { negocioNombre, nombre, email, password } = req.body;

    if (!negocioNombre || !nombre || !email || !password) {
      return res.status(400).json({ error: 'Negocio, nombre, email y contrasena son requeridos' });
    }

    const baseSlug = slugify(negocioNombre);
    if (!baseSlug) return res.status(400).json({ error: 'Nombre de negocio invalido' });

    const existente = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() },
    });
    if (existente) {
      return res.status(409).json({ error: 'Ya existe un usuario con ese email' });
    }

    const rolAdmin = await prisma.rol.upsert({
      where: { nombre: 'admin' },
      update: {},
      create: { nombre: 'admin', descripcion: 'Administrador con acceso total' },
    });

    let slug = baseSlug;
    let counter = 2;
    while (await prisma.negocio.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const usuario = await prisma.$transaction(async (tx) => {
      const negocio = await tx.negocio.create({
        data: { nombre: negocioNombre.trim(), slug },
      });

      return tx.usuario.create({
        data: {
          nombre: nombre.trim(),
          email: email.toLowerCase().trim(),
          passwordHash,
          rolId: rolAdmin.id,
          negocioId: negocio.id,
        },
        include: { rol: true, negocio: true },
      });
    });

    res.status(201).json({
      token: generarToken(usuario.id),
      usuario: usuarioPublico(usuario),
    });
  } catch (err) {
    next(err);
  }
}

async function crearUsuario(req, res, next) {
  try {
    const { nombre, email, password, rolNombre = 'trabajador' } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Nombre, email y contrasena son requeridos' });
    }

    const existente = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (existente) {
      return res.status(409).json({ error: 'Ya existe un usuario con ese email' });
    }

    const rol = await prisma.rol.findUnique({ where: { nombre: rolNombre } });
    if (!rol) {
      return res.status(400).json({ error: `Rol '${rolNombre}' no existe` });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const usuario = await prisma.usuario.create({
      data: {
        nombre: nombre.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        rolId: rol.id,
        negocioId: req.usuario?.negocioId || null,
      },
      include: { rol: true, negocio: true },
    });

    res.status(201).json(usuarioPublico(usuario));
  } catch (err) {
    next(err);
  }
}

async function listarUsuarios(req, res, next) {
  try {
    const where = req.usuario?.negocioId ? { negocioId: req.usuario.negocioId } : {};
    const usuarios = await prisma.usuario.findMany({
      where,
      include: { rol: true, negocio: true },
      orderBy: { creadoEn: 'desc' },
    });

    res.json(usuarios.map(u => ({
      ...usuarioPublico(u),
      activo: u.activo,
      creadoEn: u.creadoEn,
    })));
  } catch (err) {
    next(err);
  }
}

async function actualizarUsuario(req, res, next) {
  try {
    const { id } = req.params;
    const { nombre, activo, password } = req.body;

    const where = { id: parseInt(id) };
    const usuarioActual = await prisma.usuario.findUnique({ where });
    if (!usuarioActual || (req.usuario?.negocioId && usuarioActual.negocioId !== req.usuario.negocioId)) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const data = {};
    if (nombre) data.nombre = nombre.trim();
    if (activo !== undefined) data.activo = activo;
    if (password) data.passwordHash = await bcrypt.hash(password, 12);

    const usuario = await prisma.usuario.update({
      where,
      data,
      include: { rol: true, negocio: true },
    });

    res.json({
      ...usuarioPublico(usuario),
      activo: usuario.activo,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  login,
  me,
  registrarNegocio,
  crearUsuario,
  listarUsuarios,
  actualizarUsuario,
};
