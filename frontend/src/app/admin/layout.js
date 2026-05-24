// src/app/admin/layout.js
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import NavBar from '@/components/layout/NavBar';

export default function AdminLayout({ children }) {
  const { usuario, cargando } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!cargando && (!usuario || usuario.rol !== 'admin')) {
      router.replace('/login');
    }
  }, [usuario, cargando, router]);

  if (cargando || !usuario) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <main className="pb-24 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6">
        {children}
      </main>
    </div>
  );
}
