'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { productosAPI, ventasAPI, clientesAPI } from '@/lib/api';
import { formatMoneda } from '@/lib/auth';
import {
  addOfflineSale,
  buildClientRequestId,
  getCache,
  pendingSalesCount,
  setCache,
  syncOfflineSales,
} from '@/lib/offline';
import toast from 'react-hot-toast';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  Check,
  X,
  Package,
  User,
  Loader2,
  Wifi,
  WifiOff,
  RefreshCcw,
} from 'lucide-react';
import clsx from 'clsx';

function SelectorProducto({ productos, busqueda, setBusqueda, cargando, onAgregar }) {
  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return productos;
    return productos.filter((p) =>
      [p.nombre, p.categoria].filter(Boolean).some((value) => value.toLowerCase().includes(q))
    );
  }, [productos, busqueda]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {cargando ? (
        <div className="grid grid-cols-2 gap-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-24 rounded-2xl animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : filtrados.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-10 h-10 text-gray-200 mx-auto mb-2" />
          <p className="text-sm text-gray-400">No hay productos disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 max-h-[50vh] overflow-y-auto pb-1">
          {filtrados.map((p) => (
            <button
              key={p.id}
              onClick={() => onAgregar(p)}
              disabled={p.stock === 0}
              className={clsx(
                'relative text-left p-3 rounded-2xl border transition-all active:scale-95',
                p.stock === 0
                  ? 'opacity-40 border-gray-100 bg-gray-50 cursor-not-allowed'
                  : 'border-gray-100 bg-white hover:border-brand-300 hover:shadow-sm active:bg-brand-50'
              )}
            >
              <div className="w-full aspect-square rounded-xl bg-gray-100 mb-2 overflow-hidden">
                {p.fotoUrl ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL ?? ''}${p.fotoUrl}`}
                    alt={p.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-300" />
                  </div>
                )}
              </div>

              <p className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2">
                {p.nombre}
              </p>
              <p className="text-sm font-bold text-brand-600 mt-1">
                {formatMoneda(p.precioVenta)}
              </p>
              <span
                className={clsx(
                  'absolute top-2 right-2 text-xs font-bold px-1.5 py-0.5 rounded-lg',
                  p.stock === 0
                    ? 'bg-red-100 text-red-600'
                    : p.stock < 5
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                )}
              >
                {p.stock}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Carrito({ items, onCambiarCantidad, onEliminar }) {
  if (items.length === 0) return null;

  const total = items.reduce((s, i) => s + parseFloat(i.producto.precioVenta) * i.cantidad, 0);

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.producto.id} className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
            {item.producto.fotoUrl ? (
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL ?? ''}${item.producto.fotoUrl}`}
                alt={item.producto.nombre}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-5 h-5 text-gray-300" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{item.producto.nombre}</p>
            <p className="text-xs text-gray-400">{formatMoneda(item.producto.precioVenta)} c/u</p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onCambiarCantidad(item.producto.id, item.cantidad - 1)}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center active:bg-gray-200"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center font-bold text-sm">{item.cantidad}</span>
            <button
              onClick={() => onCambiarCantidad(item.producto.id, item.cantidad + 1)}
              disabled={item.cantidad >= item.producto.stock}
              className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center active:bg-brand-200 disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5 text-brand-600" />
            </button>
          </div>

          <div className="text-right flex-shrink-0 ml-1">
            <p className="text-sm font-bold text-gray-900">
              {formatMoneda(parseFloat(item.producto.precioVenta) * item.cantidad)}
            </p>
            <button onClick={() => onEliminar(item.producto.id)} className="text-red-400 mt-0.5">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between bg-brand-50 rounded-2xl px-4 py-3">
        <span className="font-semibold text-brand-800">Total</span>
        <span className="text-xl font-bold text-brand-700">{formatMoneda(total)}</span>
      </div>
    </div>
  );
}

export default function VentaPage() {
  const [paso, setPaso] = useState('productos');
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [clienteId, setClienteId] = useState('');
  const [notas, setNotas] = useState('');
  const [procesando, setProcesando] = useState(false);
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [offline, setOffline] = useState(false);
  const [pendientes, setPendientes] = useState(0);
  const [ventaConfirmada, setVentaConfirmada] = useState(null);

  const actualizarPendientes = useCallback(async () => {
    setPendientes(await pendingSalesCount());
  }, []);

  const cargarDatos = useCallback(async () => {
    setCargandoDatos(true);
    try {
      const [productosResp, clientesResp] = await Promise.all([
        productosAPI.listar({ limite: 200, soloActivos: 'true' }),
        clientesAPI.listar(),
      ]);
      const listaProductos = productosResp.data.data ?? productosResp.data;
      const listaClientes = clientesResp.data.data ?? clientesResp.data;
      setProductos(listaProductos);
      setClientes(listaClientes);
      await setCache('productosVenta', listaProductos);
      await setCache('clientesVenta', listaClientes);
      setOffline(false);
    } catch {
      const [productosCache, clientesCache] = await Promise.all([
        getCache('productosVenta', []),
        getCache('clientesVenta', []),
      ]);
      setProductos(productosCache);
      setClientes(clientesCache);
      setOffline(true);
      if (productosCache.length > 0) {
        toast('Trabajando con datos guardados en este dispositivo');
      } else {
        toast.error('Sin internet y sin productos guardados aun');
      }
    } finally {
      setCargandoDatos(false);
      actualizarPendientes();
    }
  }, [actualizarPendientes]);

  const sincronizarPendientes = useCallback(async (silencioso = false) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const resultado = await syncOfflineSales();
    await actualizarPendientes();
    if (resultado.synced > 0 && !silencioso) {
      toast.success(`${resultado.synced} venta(s) sincronizada(s)`);
      cargarDatos();
    }
    if (resultado.failed > 0 && !silencioso) {
      toast.error('Algunas ventas pendientes no pudieron sincronizarse');
    }
  }, [actualizarPendientes, cargarDatos]);

  useEffect(() => {
    cargarDatos();
    sincronizarPendientes(true);

    function handleOnline() {
      setOffline(false);
      sincronizarPendientes();
      cargarDatos();
    }
    function handleOffline() {
      setOffline(true);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    setOffline(!navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [cargarDatos, sincronizarPendientes]);

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existe = prev.find((i) => i.producto.id === producto.id);
      if (existe) {
        if (existe.cantidad >= producto.stock) {
          toast.error(`Stock maximo: ${producto.stock}`);
          return prev;
        }
        return prev.map((i) =>
          i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      toast.success(`${producto.nombre} agregado`, { duration: 1200 });
      return [...prev, { producto, cantidad: 1 }];
    });
  }

  function cambiarCantidad(productoId, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(productoId);
      return;
    }
    setCarrito((prev) =>
      prev.map((i) =>
        i.producto.id === productoId ? { ...i, cantidad: Math.min(nuevaCantidad, i.producto.stock) } : i
      )
    );
  }

  function eliminarDelCarrito(productoId) {
    setCarrito((prev) => prev.filter((i) => i.producto.id !== productoId));
  }

  async function guardarOffline(payload) {
    await addOfflineSale(payload);
    await actualizarPendientes();
    setVentaConfirmada({
      total: totalCarrito,
      offline: true,
    });
    setCarrito([]);
    setClienteId('');
    setNotas('');
    setPaso('productos');
    toast.success('Venta guardada en este dispositivo');
  }

  async function confirmarVenta() {
    if (carrito.length === 0) return;
    setProcesando(true);

    const payload = {
      clientRequestId: buildClientRequestId(),
      items: carrito.map((i) => ({
        productoId: i.producto.id,
        cantidad: i.cantidad,
      })),
      clienteId: clienteId || undefined,
      notas: notas.trim() || undefined,
    };

    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        await guardarOffline(payload);
        return;
      }

      const { data } = await ventasAPI.crear(payload);
      setVentaConfirmada(data);
      setCarrito([]);
      setClienteId('');
      setNotas('');
      setPaso('productos');
      cargarDatos();
    } catch (err) {
      if (!err.response) {
        await guardarOffline(payload);
        return;
      }
      const msg = err.response?.data?.error || 'Error al registrar la venta';
      toast.error(msg);
    } finally {
      setProcesando(false);
    }
  }

  const totalCarrito = carrito.reduce(
    (s, i) => s + parseFloat(i.producto.precioVenta) * i.cantidad,
    0
  );

  if (ventaConfirmada) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-10 fade-in">
        <div className={clsx(
          'w-20 h-20 rounded-full flex items-center justify-center mb-5',
          ventaConfirmada.offline ? 'bg-yellow-100' : 'bg-green-100'
        )}>
          {ventaConfirmada.offline ? (
            <WifiOff className="w-10 h-10 text-yellow-600" />
          ) : (
            <Check className="w-10 h-10 text-green-600" />
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {ventaConfirmada.offline ? 'Venta guardada offline' : 'Venta registrada'}
        </h2>
        <p className="text-gray-500 mt-2 mb-1">
          {ventaConfirmada.offline ? 'Se sincronizara al volver internet' : 'Total cobrado'}
        </p>
        <p className="text-4xl font-bold text-brand-600 mb-8">
          {formatMoneda(ventaConfirmada.total)}
        </p>
        <button
          onClick={() => setVentaConfirmada(null)}
          className="btn-primary w-full max-w-xs h-14 text-base"
        >
          <ShoppingCart className="w-5 h-5" />
          Nueva venta
        </button>
      </div>
    );
  }

  if (paso === 'confirmar') {
    return (
      <div className="space-y-4 fade-in">
        <div className="flex items-center gap-3">
          <button onClick={() => setPaso('productos')} className="p-2 hover:bg-gray-100 rounded-xl">
            <X className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Confirmar venta</h1>
        </div>

        <Carrito items={carrito} onCambiarCantidad={cambiarCantidad} onEliminar={eliminarDelCarrito} />

        <div className="card">
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <User className="w-4 h-4" /> Cliente (opcional)
          </label>
          <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} className="input-field">
            <option value="">Sin cliente registrado</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

        <div className="card">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Notas (opcional)</label>
          <textarea
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            placeholder="Observaciones de la venta..."
            rows={2}
            className="input-field resize-none"
          />
        </div>

        <button
          onClick={confirmarVenta}
          disabled={procesando || carrito.length === 0}
          className="btn-primary w-full h-14 text-base"
        >
          {procesando ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Procesando...</>
          ) : (
            <><Check className="w-5 h-5" /> Confirmar venta - {formatMoneda(totalCarrito)}</>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Nueva venta</h1>
        {carrito.length > 0 && (
          <button onClick={() => setPaso('confirmar')} className="btn-primary px-4 py-2.5 text-sm relative">
            <ShoppingCart className="w-4 h-4" />
            Ver carrito
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {carrito.reduce((s, i) => s + i.cantidad, 0)}
            </span>
          </button>
        )}
      </div>

      {(offline || pendientes > 0) && (
        <div className={clsx(
          'rounded-2xl px-4 py-3 border flex items-center justify-between gap-3',
          offline ? 'bg-yellow-50 border-yellow-100' : 'bg-green-50 border-green-100'
        )}>
          <div className="flex items-center gap-3 min-w-0">
            {offline ? <WifiOff className="w-5 h-5 text-yellow-600 flex-shrink-0" /> : <Wifi className="w-5 h-5 text-green-600 flex-shrink-0" />}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900">
                {offline ? 'Modo offline activo' : 'Con conexion'}
              </p>
              <p className="text-xs text-gray-500">
                {pendientes > 0 ? `${pendientes} venta(s) pendientes por sincronizar` : 'Puedes seguir vendiendo'}
              </p>
            </div>
          </div>
          {pendientes > 0 && !offline && (
            <button
              onClick={() => sincronizarPendientes()}
              className="p-2 rounded-xl bg-white text-brand-600 shadow-sm"
              title="Sincronizar ventas"
            >
              <RefreshCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      <SelectorProducto
        productos={productos}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        cargando={cargandoDatos}
        onAgregar={agregarAlCarrito}
      />

      {carrito.length > 0 && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 max-w-lg mx-auto">
          <button
            onClick={() => setPaso('confirmar')}
            className="w-full bg-brand-600 text-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-xl active:bg-brand-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-xl px-2 py-1 text-sm font-bold">
                {carrito.reduce((s, i) => s + i.cantidad, 0)}
              </div>
              <span className="font-semibold">Ver carrito</span>
            </div>
            <span className="font-bold text-lg">{formatMoneda(totalCarrito)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
