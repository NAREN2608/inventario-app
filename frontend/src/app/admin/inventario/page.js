// src/app/admin/inventario/page.js
'use client';
import { useState, useEffect, useCallback } from 'react';
import { productosAPI } from '@/lib/api';
import { formatMoneda } from '@/lib/auth';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Plus, Search, Package, Edit2, Trash2,
  AlertTriangle, Filter, X
} from 'lucide-react';
import clsx from 'clsx';

function StockBadge({ stock }) {
  if (stock === 0) return <span className="badge-stock-cero">Sin stock</span>;
  if (stock < 5)  return <span className="badge-stock-bajo">{stock} unid.</span>;
  return <span className="badge-stock-ok">{stock} unid.</span>;
}

function ProductoCard({ producto, onEliminar }) {
  const [eliminando, setEliminando] = useState(false);

  async function handleEliminar() {
    if (!confirm(`¿Desactivar "${producto.nombre}"?`)) return;
    setEliminando(true);
    try {
      await productosAPI.eliminar(producto.id);
      toast.success('Producto desactivado');
      onEliminar(producto.id);
    } catch {
      toast.error('Error al eliminar');
    } finally {
      setEliminando(false);
    }
  }

  return (
    <div className="card flex gap-3 fade-in">
      {/* Foto */}
      <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden">
        {producto.fotoUrl ? (
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL ?? ''}${producto.fotoUrl}`}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-6 h-6 text-gray-300" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm leading-tight truncate">
              {producto.nombre}
            </p>
            {producto.categoria && (
              <span className="text-xs text-gray-400">{producto.categoria}</span>
            )}
          </div>
          <StockBadge stock={producto.stock} />
        </div>

        <div className="flex items-center justify-between mt-2">
          <div>
            <p className="text-base font-bold text-brand-600">
              {formatMoneda(producto.precioVenta)}
            </p>
            <p className="text-xs text-gray-400">
              Costo: {formatMoneda(producto.precioCompra)} · Ganancia: {producto.pctGanancia}%
            </p>
          </div>

          <div className="flex gap-1">
            <Link
              href={`/admin/productos/${producto.id}/editar`}
              className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </Link>
            <button
              onClick={handleEliminar}
              disabled={eliminando}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InventarioPage() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pagina, setPagina] = useState(1);
  const [total, setTotal] = useState(0);

  const LIMITE = 20;

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    try {
      const params = { pagina, limite: LIMITE };
      if (busqueda) params.q = busqueda;
      if (categoria) params.categoria = categoria;

      const { data } = await productosAPI.listar(params);
      setProductos(data.data);
      setTotal(data.total);
    } catch {
      toast.error('Error cargando productos');
    } finally {
      setCargando(false);
    }
  }, [busqueda, categoria, pagina]);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  useEffect(() => {
    productosAPI.categorias()
      .then(({ data }) => setCategorias(data))
      .catch(() => {});
  }, []);

  // Reset página al buscar
  useEffect(() => { setPagina(1); }, [busqueda, categoria]);

  function handleEliminar(id) {
    setProductos(prev => prev.filter(p => p.id !== id));
    setTotal(prev => prev - 1);
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Inventario</h1>
          <p className="text-sm text-gray-500">{total} productos</p>
        </div>
        <Link href="/admin/productos/nuevo" className="btn-primary px-4 py-2.5 text-sm">
          <Plus className="w-4 h-4" />
          Nuevo
        </Link>
      </div>

      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-field pl-10"
        />
        {busqueda && (
          <button onClick={() => setBusqueda('')} className="absolute right-3 top-1/2 -translate-y-1/2">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      {/* Filtro categorías */}
      {categorias.length > 0 && (
        <div className="flex gap-2 scroll-x pb-1">
          <button
            onClick={() => setCategoria('')}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0',
              !categoria
                ? 'bg-brand-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600'
            )}
          >
            Todas
          </button>
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoria(cat === categoria ? '' : cat)}
              className={clsx(
                'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0',
                categoria === cat
                  ? 'bg-brand-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Lista */}
      {cargando ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card h-24 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : productos.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No hay productos</p>
          <Link href="/admin/productos/nuevo" className="text-brand-600 text-sm mt-2 inline-block">
            Crear el primero
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {productos.map(producto => (
            <ProductoCard
              key={producto.id}
              producto={producto}
              onEliminar={handleEliminar}
            />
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
