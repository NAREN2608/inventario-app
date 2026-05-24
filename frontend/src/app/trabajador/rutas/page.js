'use client';
import { useCallback, useEffect, useState } from 'react';
import { rutasAPI } from '@/lib/api';
import { MapPin, Search, User, CalendarDays } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RutasTrabajadorPage() {
  const [rutas, setRutas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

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

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Rutas</h1>
        <p className="text-sm text-gray-500">Consulta las zonas y clientes asignados</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          className="input-field pl-10"
          type="search"
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar ruta..."
        />
      </div>

      {cargando ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="card h-24 animate-pulse bg-gray-100" />)}</div>
      ) : rutas.length === 0 ? (
        <div className="text-center py-16">
          <MapPin className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay rutas disponibles</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rutas.map(ruta => (
            <div key={ruta.id} className="card fade-in">
              <p className="font-semibold text-gray-900">{ruta.nombre}</p>
              <p className="text-sm text-gray-500 mt-0.5">{ruta.zona || 'Sin zona definida'}</p>
              <div className="flex flex-wrap gap-2 mt-3 text-xs text-gray-400">
                {ruta.empleado && <span className="inline-flex items-center gap-1"><User className="w-3 h-3" />{ruta.empleado}</span>}
                {ruta.dia && <span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{ruta.dia}</span>}
                <span>{ruta._count?.clientes ?? 0} clientes</span>
              </div>
              {ruta.descripcion && <p className="text-xs text-gray-400 mt-2">{ruta.descripcion}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
