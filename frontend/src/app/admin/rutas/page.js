'use client';
import { useCallback, useEffect, useState } from 'react';
import { rutasAPI } from '@/lib/api';
import { MapPin, Plus, Search, X, Edit2, Trash2, User, CalendarDays } from 'lucide-react';
import toast from 'react-hot-toast';

function ModalRuta({ ruta = null, onClose, onGuardado }) {
  const [form, setForm] = useState({
    nombre: ruta?.nombre ?? '',
    zona: ruta?.zona ?? '',
    empleado: ruta?.empleado ?? '',
    dia: ruta?.dia ?? '',
    descripcion: ruta?.descripcion ?? '',
  });
  const [guardando, setGuardando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre.trim()) {
      toast.error('El nombre de la ruta es requerido');
      return;
    }

    setGuardando(true);
    try {
      const { data } = ruta
        ? await rutasAPI.actualizar(ruta.id, form)
        : await rutasAPI.crear(form);
      toast.success(ruta ? 'Ruta actualizada' : 'Ruta creada');
      onGuardado(data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al guardar la ruta');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-900">{ruta ? 'Editar ruta' : 'Nueva ruta'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl" type="button">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre *</label>
            <input className="input-field" value={form.nombre} onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))} placeholder="Ruta Centro" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Zona</label>
            <input className="input-field" value={form.zona} onChange={e => setForm(p => ({ ...p, zona: e.target.value }))} placeholder="Centro y comercio" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Empleado</label>
              <input className="input-field" value={form.empleado} onChange={e => setForm(p => ({ ...p, empleado: e.target.value }))} placeholder="Juan Perez" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Dia</label>
              <input className="input-field" value={form.dia} onChange={e => setForm(p => ({ ...p, dia: e.target.value }))} placeholder="Lunes" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Descripcion</label>
            <textarea className="input-field resize-none" rows={2} value={form.descripcion} onChange={e => setForm(p => ({ ...p, descripcion: e.target.value }))} placeholder="Observaciones o puntos importantes" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" disabled={guardando} className="btn-primary flex-1">{guardando ? 'Guardando...' : 'Guardar'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function RutasAdminPage() {
  const [rutas, setRutas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [modal, setModal] = useState(null);

  const cargarRutas = useCallback(async () => {
    setCargando(true);
    try {
      const params = {};
      if (busqueda) params.q = busqueda;
      const { data } = await rutasAPI.listar(params);
      setRutas(data);
    } catch {
      toast.error('Error cargando rutas');
    } finally {
      setCargando(false);
    }
  }, [busqueda]);

  useEffect(() => { cargarRutas(); }, [cargarRutas]);

  function handleGuardado(rutaNueva) {
    setRutas(prev => {
      const existe = prev.find(r => r.id === rutaNueva.id);
      if (existe) return prev.map(r => r.id === rutaNueva.id ? { ...r, ...rutaNueva } : r);
      return [{ ...rutaNueva, _count: { clientes: 0 } }, ...prev];
    });
  }

  async function eliminarRuta(ruta) {
    if (!confirm(`Desactivar "${ruta.nombre}"?`)) return;
    try {
      await rutasAPI.eliminar(ruta.id);
      toast.success('Ruta desactivada');
      setRutas(prev => prev.filter(r => r.id !== ruta.id));
    } catch {
      toast.error('Error al desactivar la ruta');
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Rutas</h1>
          <p className="text-sm text-gray-500">{rutas.length} registradas</p>
        </div>
        <button onClick={() => setModal('nuevo')} className="btn-primary px-4 py-2.5 text-sm">
          <Plus className="w-4 h-4" />
          Nueva
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input className="input-field pl-10" type="search" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar ruta, zona o empleado..." />
      </div>

      {cargando ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="card h-24 animate-pulse bg-gray-100" />)}</div>
      ) : rutas.length === 0 ? (
        <div className="text-center py-16">
          <MapPin className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay rutas registradas</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rutas.map(ruta => (
            <div key={ruta.id} className="card fade-in">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900">{ruta.nombre}</p>
                  <p className="text-sm text-gray-500 truncate">{ruta.zona || 'Sin zona definida'}</p>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-400">
                    {ruta.empleado && <span className="inline-flex items-center gap-1"><User className="w-3 h-3" />{ruta.empleado}</span>}
                    {ruta.dia && <span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{ruta.dia}</span>}
                    <span>{ruta._count?.clientes ?? 0} clientes</span>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setModal(ruta)} className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => eliminarRuta(ruta)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {ruta.descripcion && <p className="text-xs text-gray-400 mt-2">{ruta.descripcion}</p>}
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <ModalRuta
          ruta={modal === 'nuevo' ? null : modal}
          onClose={() => setModal(null)}
          onGuardado={handleGuardado}
        />
      )}
    </div>
  );
}
