// src/app/admin/dashboard/page.js
'use client';
import { useEffect, useState } from 'react';
import { dashboardAPI } from '@/lib/api';
import { useAuth, formatMoneda, formatFecha } from '@/lib/auth';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

function StatCard({ icon: Icon, label, valor, sub, color = 'green', href }) {
  const colores = {
    green:  'bg-green-50  text-green-600',
    blue:   'bg-blue-50   text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
    red:    'bg-red-50    text-red-600',
  };

  const card = (
    <div className="card flex items-start gap-4 hover:shadow-md transition-shadow">
      <div className={`p-3 rounded-xl ${colores[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-gray-900 mt-0.5 truncate">{valor}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      {href && <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />}
    </div>
  );

  if (href) return <Link href={href}>{card}</Link>;
  return card;
}

export default function DashboardPage() {
  const { usuario } = useAuth();
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    dashboardAPI.resumen()
      .then(({ data }) => setDatos(data))
      .catch(() => toast.error('Error cargando el resumen'))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card h-20 animate-pulse bg-gray-100" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Saludo */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Hola, {usuario?.nombre?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      {/* Alerta stock bajo */}
      {datos?.inventario?.stockBajo > 0 && (
        <Link href="/admin/inventario?filtro=stockBajo">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-yellow-800">
                {datos.inventario.stockBajo} producto{datos.inventario.stockBajo > 1 ? 's' : ''} con stock bajo
              </p>
              <p className="text-xs text-yellow-600">Toca para ver el inventario</p>
            </div>
          </div>
        </Link>
      )}

      {/* Ventas del día */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Hoy</h2>
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={ShoppingCart}
            label="Ventas"
            valor={datos?.ventasHoy?.cantidad ?? 0}
            sub="transacciones"
            color="blue"
          />
          <StatCard
            icon={TrendingUp}
            label="Ganancia"
            valor={formatMoneda(datos?.ventasHoy?.ganancia ?? 0)}
            sub={`Total: ${formatMoneda(datos?.ventasHoy?.total ?? 0)}`}
            color="green"
          />
        </div>
      </div>

      {/* Ventas del mes */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Este mes</h2>
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={ShoppingCart}
            label="Ventas"
            valor={datos?.ventasMes?.cantidad ?? 0}
            sub="transacciones"
            color="purple"
          />
          <StatCard
            icon={TrendingUp}
            label="Ganancia"
            valor={formatMoneda(datos?.ventasMes?.ganancia ?? 0)}
            sub={`Total: ${formatMoneda(datos?.ventasMes?.total ?? 0)}`}
            color="green"
          />
        </div>
      </div>

      {/* Inventario */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Inventario</h2>
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={Package}
            label="Productos"
            valor={datos?.inventario?.totalProductos ?? 0}
            sub="activos"
            color="orange"
            href="/admin/inventario"
          />
          <StatCard
            icon={Users}
            label="Clientes"
            valor={datos?.totalClientes ?? 0}
            sub="registrados"
            color="blue"
            href="/admin/clientes"
          />
        </div>
        <div className="card mt-3">
          <p className="text-sm text-gray-500 font-medium">Valor del inventario</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {formatMoneda(datos?.inventario?.valorVenta ?? 0)}
          </p>
          <p className="text-xs text-green-600 mt-1">
            Ganancia latente: {formatMoneda(datos?.inventario?.gananciaLatente ?? 0)}
          </p>
        </div>
      </div>

      {/* Últimas ventas */}
      {datos?.ultimasVentas?.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Últimas ventas</h2>
            <Link href="/admin/ventas" className="text-xs text-brand-600 font-medium">Ver todas</Link>
          </div>
          <div className="space-y-2">
            {datos.ultimasVentas.map((venta) => (
              <div key={venta.id} className="card flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {venta.cliente?.nombre ?? 'Cliente general'}
                  </p>
                  <p className="text-xs text-gray-400">
                    {venta.usuario.nombre} · {formatFecha(venta.creadoEn)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-brand-600">
                    {formatMoneda(venta.total)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {venta.detalles.reduce((a, d) => a + d.cantidad, 0)} items
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
