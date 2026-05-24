'use client';

import { useCallback, useEffect, useState } from 'react';
import { preventasAPI } from '@/lib/api';
import { formatFecha, formatMoneda } from '@/lib/auth';
import toast from 'react-hot-toast';
import { Check, ClipboardList, Loader2, RefreshCcw, X } from 'lucide-react';
import clsx from 'clsx';

const estados = [
  { value: '', label: 'Todas' },
  { value: 'PENDIENTE', label: 'Pendientes' },
  { value: 'CONFIRMADA', label: 'Confirmadas' },
  { value: 'CANCELADA', label: 'Canceladas' },
];

function EstadoBadge({ estado }) {
  return (
    <span
      className={clsx(
        'text-xs font-bold px-2 py-1 rounded-lg',
        estado === 'CONFIRMADA' && 'bg-green-100 text-green-700',
        estado === 'CANCELADA' && 'bg-red-100 text-red-700',
        estado === 'PENDIENTE' && 'bg-yellow-100 text-yellow-700'
      )}
    >
      {estado}
    </span>
  );
}

function PreventaCard({ preventa, onActualizar }) {
  const [actualizando, setActualizando] = useState(false);

  async function cambiarEstado(estado) {
    setActualizando(true);
    try {
      await preventasAPI.actualizarEstado(preventa.id, estado);
      toast.success('Preventa actualizada');
      onActualizar();
    } catch (err) {
      toast.error(err.response?.data?.error || 'No se pudo actualizar');
    } finally {
      setActualizando(false);
    }
  }

  return (
    <div className="card fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-bold text-gray-900">{preventa.nombreCliente}</h2>
            <EstadoBadge estado={preventa.estado} />
          </div>
          <p className="text-xs text-gray-400 mt-1">{formatFecha(preventa.creadoEn)}</p>
          {(preventa.telefono || preventa.direccion) && (
            <p className="text-sm text-gray-500 mt-2">
              {[preventa.telefono, preventa.direccion].filter(Boolean).join(' - ')}
            </p>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-lg font-bold text-brand-600">{formatMoneda(preventa.total)}</p>
          <p className="text-xs text-gray-400">{preventa.detalles.length} item(s)</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
        {preventa.detalles.map((detalle) => (
          <div key={detalle.id} className="flex items-center justify-between gap-3 text-sm">
            <div className="min-w-0">
              <p className="font-medium text-gray-800 truncate">{detalle.producto.nombre}</p>
              <p className="text-xs text-gray-400">x{detalle.cantidad} - {formatMoneda(detalle.precioUnit)} c/u</p>
            </div>
            <p className="font-semibold text-gray-900 flex-shrink-0">
              {formatMoneda(parseFloat(detalle.precioUnit) * detalle.cantidad)}
            </p>
          </div>
        ))}
        {preventa.notas && <p className="text-xs text-gray-400 italic pt-1">Nota: {preventa.notas}</p>}
      </div>

      {preventa.estado === 'PENDIENTE' && (
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={() => cambiarEstado('CONFIRMADA')}
            disabled={actualizando}
            className="btn-primary h-11 text-sm"
          >
            {actualizando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            Confirmar
          </button>
          <button
            onClick={() => cambiarEstado('CANCELADA')}
            disabled={actualizando}
            className="btn-secondary h-11 text-sm text-red-600"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
        </div>
      )}
    </div>
  );
}

export default function PreventasPage() {
  const [preventas, setPreventas] = useState([]);
  const [estado, setEstado] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargarPreventas = useCallback(async () => {
    setCargando(true);
    try {
      const params = estado ? { estado } : undefined;
      const { data } = await preventasAPI.listar(params);
      setPreventas(data);
    } catch {
      toast.error('Error cargando preventas');
    } finally {
      setCargando(false);
    }
  }, [estado]);

  useEffect(() => {
    cargarPreventas();
  }, [cargarPreventas]);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Preventas</h1>
          <p className="text-sm text-gray-500">Solicitudes recibidas desde el catalogo virtual</p>
        </div>
        <button onClick={cargarPreventas} className="p-2 rounded-xl bg-white border border-gray-100 text-gray-500">
          <RefreshCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {estados.map((item) => (
          <button
            key={item.value}
            onClick={() => setEstado(item.value)}
            className={clsx(
              'px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap border',
              estado === item.value
                ? 'bg-brand-600 border-brand-600 text-white'
                : 'bg-white border-gray-100 text-gray-600'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {cargando ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card h-28 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : preventas.length === 0 ? (
        <div className="text-center py-16">
          <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay preventas para mostrar</p>
        </div>
      ) : (
        <div className="space-y-2">
          {preventas.map((preventa) => (
            <PreventaCard key={preventa.id} preventa={preventa} onActualizar={cargarPreventas} />
          ))}
        </div>
      )}
    </div>
  );
}
