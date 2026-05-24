// src/app/admin/productos/[id]/editar/page.js
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productosAPI } from '@/lib/api';
import ProductoForm from '@/components/ui/ProductoForm';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EditarProductoPage() {
  const { id } = useParams();
  const router = useRouter();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    productosAPI.obtener(id)
      .then(({ data }) => setProducto(data))
      .catch(() => {
        toast.error('Producto no encontrado');
        router.push('/admin/inventario');
      })
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return (
      <div className="flex justify-center py-16">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4 fade-in">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Editar producto</h1>
          <p className="text-sm text-gray-500 truncate max-w-[200px]">{producto?.nombre}</p>
        </div>
      </div>

      <div className="card">
        <ProductoForm productoInicial={producto} />
      </div>
    </div>
  );
}
