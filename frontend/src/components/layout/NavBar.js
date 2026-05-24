// src/components/layout/NavBar.js
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ClipboardList,
  MapPin,
  LogOut,
} from 'lucide-react';
import clsx from 'clsx';

const navAdmin = [
  { href: '/admin/dashboard',  label: 'Inicio',    icon: LayoutDashboard },
  { href: '/admin/inventario', label: 'Inventario', icon: Package },
  { href: '/admin/ventas',     label: 'Ventas',     icon: ClipboardList },
  { href: '/admin/preventas',  label: 'Preventas',  icon: ShoppingCart },
  { href: '/admin/clientes',   label: 'Clientes',   icon: Users },
  { href: '/admin/rutas',      label: 'Rutas',      icon: MapPin },
];

const navTrabajador = [
  { href: '/trabajador/venta', label: 'Vender', icon: ShoppingCart },
  { href: '/trabajador/clientes', label: 'Clientes', icon: Users },
  { href: '/trabajador/rutas', label: 'Rutas', icon: MapPin },
];

export default function NavBar() {
  const { usuario, logout } = useAuth();
  const pathname = usePathname();

  const nav = usuario?.rol === 'admin' ? navAdmin : navTrabajador;

  return (
    <>
      {/* Top bar para escritorio */}
      <header className="hidden md:flex items-center justify-between bg-white border-b border-gray-100 px-6 py-3 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900">Inventario Pro</span>
        </div>

        <nav className="flex items-center gap-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                pathname.startsWith(href)
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{usuario?.nombre}</span>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Bottom nav para móvil */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 safe-bottom overflow-x-auto">
        <div className="flex min-w-max">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'min-w-[64px] flex flex-col items-center justify-center gap-1 py-3 px-2 text-xs font-medium transition-colors',
                pathname.startsWith(href)
                  ? 'text-brand-600'
                  : 'text-gray-400'
              )}
            >
              <Icon className={clsx(
                'w-6 h-6',
                pathname.startsWith(href) ? 'text-brand-600' : 'text-gray-400'
              )} />
              {label}
            </Link>
          ))}
          {/* Botón logout en móvil */}
          <button
            onClick={logout}
            className="min-w-[64px] flex flex-col items-center justify-center gap-1 py-3 px-2 text-xs font-medium text-gray-400"
          >
            <LogOut className="w-6 h-6" />
            Salir
          </button>
        </div>
      </nav>
    </>
  );
}
