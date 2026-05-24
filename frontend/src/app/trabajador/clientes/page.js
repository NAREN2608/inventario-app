'use client';
import { useCallback, useEffect, useState } from 'react';
import { clientesAPI } from '@/lib/api';
import { Search, User, Phone, Mail, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ClientesTrabajadorPage() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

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

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Clientes</h1>
        <p className="text-sm text-gray-500">Consulta clientes para tus ventas</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          className="input-field pl-10"
          type="search"
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar cliente..."
        />
      </div>

      {cargando ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="card h-20 animate-pulse bg-gray-100" />)}</div>
      ) : clientes.length === 0 ? (
        <div className="text-center py-16">
          <User className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay clientes disponibles</p>
        </div>
      ) : (
        <div className="space-y-2">
          {clientes.map(cliente => (
            <div key={cliente.id} className="card fade-in">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-brand-600" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{cliente.nombre}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-gray-400">
                    {cliente.telefono && <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" />{cliente.telefono}</span>}
                    {cliente.email && <span className="inline-flex items-center gap-1"><Mail className="w-3 h-3" />{cliente.email}</span>}
                    {cliente.direccion && <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" />{cliente.direccion}</span>}
                  </div>
                  {cliente.ruta && <p className="text-xs text-brand-600 mt-2">Ruta: {cliente.ruta.nombre}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
