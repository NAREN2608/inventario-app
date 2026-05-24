'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { authAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Building2, Eye, EyeOff, Loader2, ShoppingCart, UserPlus } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [modoRegistro, setModoRegistro] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [registro, setRegistro] = useState({
    negocioNombre: '',
    nombre: '',
    email: '',
    password: '',
  });

  async function handleLogin(e) {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Ingresa email y contrasena');
      return;
    }

    setCargando(true);
    try {
      await login(email.trim(), password);
      toast.success('Bienvenido');
    } catch (err) {
      const msg = err.response?.data?.error || 'Error al iniciar sesion';
      toast.error(msg);
    } finally {
      setCargando(false);
    }
  }

  async function handleRegistro(e) {
    e.preventDefault();
    if (!registro.negocioNombre || !registro.nombre || !registro.email || !registro.password) {
      toast.error('Completa todos los campos');
      return;
    }

    setCargando(true);
    try {
      await authAPI.registrarNegocio(registro);
      await login(registro.email.trim(), registro.password);
      toast.success('Negocio creado');
    } catch (err) {
      const msg = err.response?.data?.error || 'No se pudo crear el negocio';
      toast.error(msg);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center p-4">
      <div className="w-full max-w-sm fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <ShoppingCart className="w-8 h-8 text-brand-600" />
          </div>
          <h1 className="text-2xl font-bold text-white">Inventario Pro</h1>
          <p className="text-brand-200 text-sm mt-1">Sistema de gestion de ventas</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6">
          {modoRegistro ? (
            <>
              <button
                type="button"
                onClick={() => setModoRegistro(false)}
                className="flex items-center gap-2 text-sm text-gray-500 mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al ingreso
              </button>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Crear negocio</h2>

              <form onSubmit={handleRegistro} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre del negocio</label>
                  <input
                    value={registro.negocioNombre}
                    onChange={(e) => setRegistro((prev) => ({ ...prev, negocioNombre: e.target.value }))}
                    placeholder="Distribuidora Karol"
                    className="input-field"
                    disabled={cargando}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre del administrador</label>
                  <input
                    value={registro.nombre}
                    onChange={(e) => setRegistro((prev) => ({ ...prev, nombre: e.target.value }))}
                    placeholder="Nombre completo"
                    className="input-field"
                    disabled={cargando}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Correo electronico</label>
                  <input
                    type="email"
                    value={registro.email}
                    onChange={(e) => setRegistro((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="admin@negocio.com"
                    className="input-field"
                    disabled={cargando}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Contrasena</label>
                  <input
                    type="password"
                    value={registro.password}
                    onChange={(e) => setRegistro((prev) => ({ ...prev, password: e.target.value }))}
                    placeholder="Minimo 6 caracteres"
                    className="input-field"
                    disabled={cargando}
                  />
                </div>
                <button type="submit" disabled={cargando} className="btn-primary w-full h-12 text-base">
                  {cargando ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Creando...</>
                  ) : (
                    <><Building2 className="w-5 h-5" /> Crear negocio</>
                  )}
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Iniciar sesion</h2>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Correo electronico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@empresa.com"
                    autoComplete="email"
                    className="input-field"
                    disabled={cargando}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Contrasena</label>
                  <div className="relative">
                    <input
                      type={verPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="********"
                      autoComplete="current-password"
                      className="input-field pr-12"
                      disabled={cargando}
                    />
                    <button
                      type="button"
                      onClick={() => setVerPassword(!verPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      tabIndex={-1}
                    >
                      {verPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={cargando} className="btn-primary w-full mt-2 h-12 text-base">
                  {cargando ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Ingresando...</>
                  ) : (
                    'Ingresar'
                  )}
                </button>
              </form>

              <button
                type="button"
                onClick={() => setModoRegistro(true)}
                className="btn-secondary w-full mt-3 h-12 text-base"
              >
                <UserPlus className="w-5 h-5" />
                Crear cuenta de negocio
              </button>

              <div className="mt-5 p-3 bg-gray-50 rounded-xl text-xs text-gray-500 space-y-1">
                <p className="font-semibold text-gray-600">Cuentas de prueba:</p>
                <p>Admin: <span className="font-mono">admin@empresa.com</span> / admin123</p>
                <p>Empleado: <span className="font-mono">juan@empresa.com</span> / trabajador123</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
