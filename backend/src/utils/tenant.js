function negocioWhere(req) {
  return req.usuario?.negocioId ? { negocioId: req.usuario.negocioId } : {};
}

function negocioData(req) {
  return req.usuario?.negocioId ? { negocioId: req.usuario.negocioId } : {};
}

function slugify(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

module.exports = { negocioWhere, negocioData, slugify };
