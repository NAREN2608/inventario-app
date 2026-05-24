'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { publicAPI } from '@/lib/api';
import { formatMoneda } from '@/lib/auth';
import toast from 'react-hot-toast';
import { Check, Minus, Package, Plus, Search, Send, ShoppingCart, Trash2 } from 'lucide-react';

function totalCarrito(items) {
  return items.reduce((total, item) => total + parseFloat(item.producto.precioVenta) * item.cantidad, 0);
}

export default function CatalogoPage() {
  const { slug } = useParams();
  const [negocio, setNegocio] = useState(null);
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [confirmado, setConfirmado] = useState(false);
  const [cliente, setCliente] = useState({
    nombreCliente: '',
    telefono: '',
    direccion: '',
    notas: '',
  });

  useEffect(() => {
    async function cargarCatalogo() {
      setCargando(true);
      try {
        const { data } = await publicAPI.catalogo(slug);
        setNegocio(data.negocio);
        setProductos(data.productos);
      } catch {
        toast.error('No se pudo cargar el catalogo');
      } finally {
        setCargando(false);
      }
    }

    if (slug) cargarCatalogo();
  }, [slug]);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return productos;
    return productos.filter((p) =>
      [p.nombre, p.categoria].filter(Boolean).some((value) => value.toLowerCase().includes(q))
    );
  }, [productos, busqueda]);

  function agregar(producto) {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.producto.id === producto.id);
      if (existe) {
        if (existe.cantidad >= producto.stock) {
          toast.error('No hay mas unidades disponibles');
          return prev;
        }
        return prev.map((item) =>
          item.producto.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { producto, cantidad: 1 }];
    });
  }

  function cambiarCantidad(productoId, cantidad) {
    if (cantidad <= 0) {
      setCarrito((prev) => prev.filter((item) => item.producto.id !== productoId));
      return;
    }
    setCarrito((prev) =>
      prev.map((item) =>
        item.producto.id === productoId
          ? { ...item, cantidad: Math.min(cantidad, item.producto.stock) }
          : item
      )
    );
  }

  async function enviarPreventa(e) {
    e.preventDefault();
    if (!cliente.nombreCliente.trim() || carrito.length === 0) {
      toast.error('Escribe tu nombre y agrega productos');
      return;
    }

    setEnviando(true);
    try {
      await publicAPI.crearPreventa({
        slug,
        ...cliente,
        items: carrito.map((item) => ({
          productoId: item.producto.id,
          cantidad: item.cantidad,
        })),
      });
      setConfirmado(true);
      setCarrito([]);
      setCliente({ nombreCliente: '', telefono: '', direccion: '', notas: '' });
    } catch (err) {
      toast.error(err.response?.data?.error || 'No se pudo enviar la preventa');
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) {
    return (
      <main className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="h-16 rounded-2xl bg-white animate-pulse" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-white animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!negocio) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 text-center">
        <div>
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h1 className="text-xl font-bold text-gray-900">Catalogo no disponible</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-28 md:pb-8">
      <div className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Catalogo</p>
              <h1 className="text-xl font-bold text-gray-900">{negocio.nombre}</h1>
            </div>
            <div className="flex items-center gap-2 text-brand-600 font-bold">
              <ShoppingCart className="w-5 h-5" />
              {carrito.reduce((s, i) => s + i.cantidad, 0)}
            </div>
          </div>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar productos..."
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-5 grid lg:grid-cols-[1fr_360px] gap-5">
        <section className="grid grid-cols-2 md:grid-cols-3 gap-3 content-start">
          {filtrados.map((producto) => (
            <article key={producto.id} className="bg-white border border-gray-100 rounded-2xl p-3">
              <div className="aspect-square rounded-xl bg-gray-100 overflow-hidden mb-3">
                {producto.fotoUrl ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL ?? ''}${producto.fotoUrl}`}
                    alt={producto.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-8 h-8 text-gray-300" />
                  </div>
                )}
              </div>
              <h2 className="text-sm font-semibold text-gray-900 leading-tight min-h-10">{producto.nombre}</h2>
              <div className="flex items-center justify-between mt-3 gap-2">
                <div>
                  <p className="text-base font-bold text-brand-600">{formatMoneda(producto.precioVenta)}</p>
                  <p className="text-xs text-gray-400">Stock {producto.stock}</p>
                </div>
                <button onClick={() => agregar(producto)} className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="bg-white border border-gray-100 rounded-2xl p-4 h-fit lg:sticky lg:top-28">
          {confirmado ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-green-100 mx-auto flex items-center justify-center mb-3">
                <Check className="w-7 h-7 text-green-600" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Preventa enviada</h2>
              <p className="text-sm text-gray-500 mt-1">El negocio recibio tu solicitud.</p>
              <button onClick={() => setConfirmado(false)} className="btn-secondary w-full mt-5">
                Hacer otra preventa
              </button>
            </div>
          ) : (
            <form onSubmit={enviarPreventa} className="space-y-4">
              <div>
                <h2 className="font-bold text-gray-900">Tu pedido</h2>
                <p className="text-sm text-gray-500">{carrito.length} producto(s)</p>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {carrito.length === 0 ? (
                  <p className="text-sm text-gray-400 py-6 text-center">Agrega productos al carrito</p>
                ) : (
                  carrito.map((item) => (
                    <div key={item.producto.id} className="flex items-center gap-2 border-b border-gray-50 pb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.producto.nombre}</p>
                        <p className="text-xs text-gray-400">{formatMoneda(item.producto.precioVenta)}</p>
                      </div>
                      <button type="button" onClick={() => cambiarCantidad(item.producto.id, item.cantidad - 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.cantidad}</span>
                      <button type="button" onClick={() => cambiarCantidad(item.producto.id, item.cantidad + 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => cambiarCantidad(item.producto.id, 0)} className="w-8 h-8 rounded-lg text-red-500 flex items-center justify-center">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="rounded-2xl bg-brand-50 px-4 py-3 flex items-center justify-between">
                <span className="font-semibold text-brand-900">Total</span>
                <span className="text-xl font-bold text-brand-700">{formatMoneda(totalCarrito(carrito))}</span>
              </div>

              <div className="space-y-3">
                <input
                  value={cliente.nombreCliente}
                  onChange={(e) => setCliente((prev) => ({ ...prev, nombreCliente: e.target.value }))}
                  placeholder="Nombre"
                  className="input-field"
                />
                <input
                  value={cliente.telefono}
                  onChange={(e) => setCliente((prev) => ({ ...prev, telefono: e.target.value }))}
                  placeholder="Telefono"
                  className="input-field"
                />
                <input
                  value={cliente.direccion}
                  onChange={(e) => setCliente((prev) => ({ ...prev, direccion: e.target.value }))}
                  placeholder="Direccion"
                  className="input-field"
                />
                <textarea
                  value={cliente.notas}
                  onChange={(e) => setCliente((prev) => ({ ...prev, notas: e.target.value }))}
                  placeholder="Notas"
                  rows={2}
                  className="input-field resize-none"
                />
              </div>

              <button disabled={enviando || carrito.length === 0} className="btn-primary w-full h-12">
                {enviando ? <><Send className="w-4 h-4 animate-pulse" /> Enviando...</> : <><Send className="w-4 h-4" /> Enviar preventa</>}
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}
