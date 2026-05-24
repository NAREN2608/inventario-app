// src/app/admin/ventas/page.js
'use client';
import { useState, useEffect, useCallback } from 'react';
import { ventasAPI } from '@/lib/api';
import { formatMoneda, formatFecha } from '@/lib/auth';
import { ClipboardList, ChevronDown, ChevronUp, CalendarDays } from 'lucide-react';
import toast from 'react-hot-toast';
import clsx from 'clsx';

function VentaCard({ venta }) {
  const [expandida, setExpandida] = useState(false);

  return (
    <div className="card fade-in">
      {/* Cabecera */}
      <button
        className="w-full text-left"
        onClick={() => setExpandida(!expandida)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-900 text-sm">
                {venta.cliente?.nombre ?? 'Cliente general'}
              </p>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              {venta.usuario.nombre} · {formatFecha(venta.creadoEn)}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="text-right">
              <p className="font-bold text-brand-600 text-sm">{formatMoneda(venta.total)}</p>
              <p className="text-xs text-green-600">+{formatMoneda(venta.gananciaTotal)}</p>
            </div>
            {expandida
              ? <ChevronUp className="w-4 h-4 text-gray-400" />
              : <ChevronDown className="w-4 h-4 text-gray-400" />
            }
          </div>
        </div>
      </button>

      {/* Detalle expandible */}
      {expandida && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
          {venta.detalles.map(d => (
            <div key={d.id} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                {d.producto.fotoUrl ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL ?? ''}${d.producto.fotoUrl}`}
                    alt={d.producto.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{d.producto.nombre}</p>
                <p className="text-xs text-gray-400">x{d.cantidad} · {formatMoneda(d.precioUnit)} c/u</p>
              </div>
              <p className="text-sm font-semibold text-gray-900 flex-shrink-0">
                {formatMoneda(d.precioUnit * d.cantidad)}
              </p>
            </div>
          ))}
          {venta.notas && (
            <p className="text-xs text-gray-400 pt-1 italic">Nota: {venta.notas}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function VentasPage() {
  const [ventas, setVentas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pagina, setPagina] = useState(1);
  const [total, setTotal] = useState(0);
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');

  const LIMITE = 15;

  const cargarVentas = useCallback(async () => {
    setCargando(true);
    try {
      const params = { pagina, limite: LIMITE };
      if (fechaDesde) params.fechaDesde = fechaDesde;
      if (fechaHasta) params.fechaHasta = fechaHasta;

      const { data } = await ventasAPI.listar(params);
      setVentas(data.data);
      setTotal(data.total);
    } catch {
      toast.error('Error cargando ventas');
    } finally {
      setCargando(false);
    }
  }, [pagina, fechaDesde, fechaHasta]);

  useEffect(() => { cargarVentas(); }, [cargarVentas]);
  useEffect(() => { setPagina(1); }, [fechaDesde, fechaHasta]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Historial de ventas</h1>
        <p className="text-sm text-gray-500">{total} ventas registradas</p>
      </div>

      {/* Filtros por fecha */}
      <div className="card">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <CalendarDays className="w-3.5 h-3.5" /> Filtrar por fecha
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Desde</label>
            <input
              type="date"
              value={fechaDesde}
              onChange={e => setFechaDesde(e.target.value)}
              className="input-field text-sm py-2"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Hasta</label>
            <input
              type="date"
              value={fechaHasta}
              onChange={e => setFechaHasta(e.target.value)}
              className="input-field text-sm py-2"
            />
          </div>
        </div>
        {(fechaDesde || fechaHasta) && (
          <button
            onClick={() => { setFechaDesde(''); setFechaHasta(''); }}
            className="mt-2 text-xs text-brand-600 font-medium"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Lista */}
      {cargando ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card h-20 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : ventas.length === 0 ? (
        <div className="text-center py-16">
          <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay ventas en este período</p>
        </div>
      ) : (
        <div className="space-y-2">
          {ventas.map(venta => (
            <VentaCard key={venta.id} venta={venta} />
          ))}
        </div>
      )}

      {/* Paginación */}
      {total > LIMITE && (
        <div className="flex justify-center gap-2 py-4">
          <button
            onClick={() => setPagina(p => Math.max(1, p - 1))}
            disabled={pagina === 1}
            className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
          >
            Anterior
          </button>
          <span className="flex items-center text-sm text-gray-500">
            {pagina} / {Math.ceil(total / LIMITE)}
          </span>
          <button
            onClick={() => setPagina(p => p + 1)}
            disabled={pagina >= Math.ceil(total / LIMITE)}
            className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
