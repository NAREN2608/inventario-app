// src/app/admin/productos/nuevo/page.js
'use client';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProductoForm from '@/components/ui/ProductoForm';

export default function NuevoProductoPage() {
  const router = useRouter();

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
          <h1 className="text-xl font-bold text-gray-900">Nuevo producto</h1>
          <p className="text-sm text-gray-500">Completa los datos del producto</p>
        </div>
      </div>

      <div className="card">
        <ProductoForm />
      </div>
    </div>
  );
}
