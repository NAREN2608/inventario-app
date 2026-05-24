// src/components/ui/ProductoForm.js
'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { productosAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { Camera, Upload, X, Loader2, Package } from 'lucide-react';

export default function ProductoForm({ productoInicial = null }) {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [guardando, setGuardando] = useState(false);
  const [fotoPreview, setFotoPreview] = useState(
    productoInicial?.fotoUrl
      ? `${process.env.NEXT_PUBLIC_API_URL ?? ''}${productoInicial.fotoUrl}`
      : null
  );
  const [fotoFile, setFotoFile] = useState(null);

  const [form, setForm] = useState({
    nombre: productoInicial?.nombre ?? '',
    precioCompra: productoInicial?.precioCompra ?? '',
    pctGanancia: productoInicial?.pctGanancia ?? '',
    stock: productoInicial?.stock ?? '',
    categoria: productoInicial?.categoria ?? '',
  });

  // Precio sugerido calculado en tiempo real
  const precioSugerido =
    form.precioCompra && form.pctGanancia
      ? (parseFloat(form.precioCompra) * (1 + parseFloat(form.pctGanancia) / 100)).toFixed(0)
      : null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleFoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFotoFile(file);
    const url = URL.createObjectURL(file);
    setFotoPreview(url);
  }

  function quitarFoto() {
    setFotoFile(null);
    setFotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.nombre.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }
    if (!form.precioCompra || parseFloat(form.precioCompra) < 0) {
      toast.error('Ingresa un precio de compra válido');
      return;
    }
    if (form.pctGanancia === '' || parseFloat(form.pctGanancia) < 0) {
      toast.error('Ingresa un porcentaje de ganancia válido');
      return;
    }

    setGuardando(true);

    try {
      const formData = new FormData();
      formData.append('nombre', form.nombre.trim());
      formData.append('precioCompra', form.precioCompra);
      formData.append('pctGanancia', form.pctGanancia);
      formData.append('stock', form.stock || '0');
      if (form.categoria) formData.append('categoria', form.categoria.trim());
      if (fotoFile) formData.append('foto', fotoFile);

      if (productoInicial) {
        await productosAPI.actualizar(productoInicial.id, formData);
        toast.success('Producto actualizado');
      } else {
        await productosAPI.crear(formData);
        toast.success('Producto creado');
      }

      router.push('/admin/inventario');
      router.refresh();
    } catch (err) {
      const msg = err.response?.data?.error || 'Error al guardar el producto';
      toast.error(msg);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Foto del producto */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Foto del producto
        </label>

        {fotoPreview ? (
          <div className="relative w-full max-w-xs">
            <img
              src={fotoPreview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-2xl border border-gray-200"
            />
            <button
              type="button"
              onClick={quitarFoto}
              className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            {/* Cámara (móvil) */}
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="flex-1 flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-brand-400 hover:text-brand-500 transition-colors"
            >
              <Camera className="w-6 h-6" />
              <span className="text-xs font-medium">Tomar foto</span>
            </button>

            {/* Galería */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-brand-400 hover:text-brand-500 transition-colors"
            >
              <Upload className="w-6 h-6" />
              <span className="text-xs font-medium">Subir imagen</span>
            </button>
          </div>
        )}

        {/* Inputs ocultos */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFoto}
          className="hidden"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFoto}
          className="hidden"
        />
      </div>

      {/* Nombre */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Nombre del producto <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Agua mineral 500ml"
          className="input-field"
          required
        />
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Categoría <span className="text-gray-400">(opcional)</span>
        </label>
        <input
          type="text"
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          placeholder="Ej: Bebidas, Snacks, Dulces..."
          className="input-field"
        />
      </div>

      {/* Precios */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Precio de compra <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="precioCompra"
            value={form.precioCompra}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="1"
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            % de ganancia <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="pctGanancia"
            value={form.pctGanancia}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="1"
            className="input-field"
            required
          />
        </div>
      </div>

      {/* Precio sugerido calculado */}
      {precioSugerido && (
        <div className="bg-brand-50 border border-brand-100 rounded-xl p-3 flex items-center justify-between">
          <span className="text-sm text-brand-700 font-medium">Precio de venta sugerido</span>
          <span className="text-lg font-bold text-brand-700">
            ${parseInt(precioSugerido).toLocaleString('es-CO')}
          </span>
        </div>
      )}

      {/* Stock */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Cantidad en inventario
        </label>
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="0"
          min="0"
          step="1"
          className="input-field"
        />
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary flex-1"
          disabled={guardando}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={guardando}
          className="btn-primary flex-1"
        >
          {guardando ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Guardando...</>
          ) : (
            productoInicial ? 'Actualizar' : 'Crear producto'
          )}
        </button>
      </div>
    </form>
  );
}
