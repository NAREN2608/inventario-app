// src/app/admin/clientes/page.js
'use client';
import { useState, useEffect, useCallback } from 'react';
import { clientesAPI, rutasAPI } from '@/lib/api';
import { Plus, Search, User, Phone, Mail, Trash2, Edit2, X, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

function ModalCliente({ cliente = null, onClose, onGuardado }) {
  const [form, setForm] = useState({
    nombre: cliente?.nombre ?? '',
    telefono: cliente?.telefono ?? '',
    email: cliente?.email ?? '',
    direccion: cliente?.direccion ?? '',
    rutaId: cliente?.rutaId ?? '',
    notas: cliente?.notas ?? '',
  });
  const [rutas, setRutas] = useState([]);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    rutasAPI.listar()
      .then(({ data }) => setRutas(data))
      .catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre.trim()) {
      toast.error('El nombre es requerido');
      return;
    }
    setGuardando(true);
    try {
      if (cliente) {
        const { data } = await clientesAPI.actualizar(cliente.id, form);
        toast.success('Cliente actualizado');
        onGuardado(data);
      } else {
        const { data } = await clientesAPI.crear(form);
        toast.success('Cliente creado');
        onGuardado(data);
      }
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al guardar');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 fade-in">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-900">
            {cliente ? 'Editar cliente' : 'Nuevo cliente'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
              placeholder="Nombre completo"
              className="input-field"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Teléfono</label>
            <input
              type="tel"
              value={form.telefono}
              onChange={e => setForm(p => ({ ...p, telefono: e.target.value }))}
              placeholder="300 123 4567"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              placeholder="correo@email.com"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Direccion</label>
            <input
              type="text"
              value={form.direccion}
              onChange={e => setForm(p => ({ ...p, direccion: e.target.value }))}
              placeholder="Direccion del cliente"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Ruta</label>
            <select
              value={form.rutaId}
              onChange={e => setForm(p => ({ ...p, rutaId: e.target.value }))}
              className="input-field"
            >
              <option value="">Sin ruta asignada</option>
              {rutas.map(ruta => (
                <option key={ruta.id} value={ruta.id}>{ruta.nombre}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notas</label>
            <textarea
              value={form.notas}
              onChange={e => setForm(p => ({ ...p, notas: e.target.value }))}
              placeholder="Información adicional..."
              rows={2}
              className="input-field resize-none"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={guardando} className="btn-primary flex-1">
              {guardando ? 'Guardando...' : (cliente ? 'Actualizar' : 'Crear')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [modal, setModal] = useState(null); // null | 'nuevo' | cliente

  const cargarClientes = useCallback(async () => {
    setCargando(true);
    try {
      const params = {};
      if (busqueda) params.q = busqueda;
      const { data } = await clientesAPI.listar(params);
      setClientes(data);
    } catch {
      toast.error('Error cargando clientes');
    } finally {
      setCargando(false);
    }
  }, [busqueda]);

  useEffect(() => { cargarClientes(); }, [cargarClientes]);

  async function eliminarCliente(cliente) {
    if (!confirm(`¿Eliminar a "${cliente.nombre}"? Se perderán sus datos.`)) return;
    try {
      await clientesAPI.eliminar(cliente.id);
      toast.success('Cliente eliminado');
      setClientes(prev => prev.filter(c => c.id !== cliente.id));
    } catch {
      toast.error('Error al eliminar el cliente');
    }
  }

  function handleGuardado(clienteNuevo) {
    setClientes(prev => {
      const existe = prev.find(c => c.id === clienteNuevo.id);
      if (existe) return prev.map(c => c.id === clienteNuevo.id ? clienteNuevo : c);
      return [clienteNuevo, ...prev];
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Clientes</h1>
          <p className="text-sm text-gray-500">{clientes.length} registrados</p>
        </div>
        <button onClick={() => setModal('nuevo')} className="btn-primary px-4 py-2.5 text-sm">
          <Plus className="w-4 h-4" />
          Nuevo
        </button>
      </div>

      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          placeholder="Buscar por nombre, teléfono..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Lista */}
      {cargando ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card h-20 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : clientes.length === 0 ? (
        <div className="text-center py-16">
          <User className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay clientes aún</p>
        </div>
      ) : (
        <div className="space-y-2">
          {clientes.map(cliente => (
            <div key={cliente.id} className="card fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{cliente.nombre}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    {cliente.telefono && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {cliente.telefono}
                      </span>
                    )}
                    {cliente.email && (
                      <span className="text-xs text-gray-400 flex items-center gap-1 truncate">
                        <Mail className="w-3 h-3" /> {cliente.email}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-400">
                    {cliente.direccion && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {cliente.direccion}
                      </span>
                    )}
                    {cliente.ruta && (
                      <span className="text-brand-600">Ruta: {cliente.ruta.nombre}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    onClick={() => setModal(cliente)}
                    className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => eliminarCliente(cliente)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {cliente.notas && (
                <p className="text-xs text-gray-400 mt-2 pl-13">{cliente.notas}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <ModalCliente
          cliente={modal === 'nuevo' ? null : modal}
          onClose={() => setModal(null)}
          onGuardado={handleGuardado}
        />
      )}
    </div>
  );
}
