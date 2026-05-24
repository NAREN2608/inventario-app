import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? '',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

export const authAPI = {
  login: (data) => api.post('/api/auth/login', data),
  registrarNegocio: (data) => api.post('/api/auth/registrar-negocio', data),
  me: () => api.get('/api/auth/me'),
  crearUsuario: (data) => api.post('/api/auth/usuarios', data),
  listarUsuarios: () => api.get('/api/auth/usuarios'),
  actualizarUsuario: (id, data) => api.patch(`/api/auth/usuarios/${id}`, data),
};

export const productosAPI = {
  listar: (params) => api.get('/api/productos', { params }),
  obtener: (id) => api.get(`/api/productos/${id}`),
  crear: (formData) => api.post('/api/productos', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  actualizar: (id, formData) => api.put(`/api/productos/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  eliminar: (id) => api.delete(`/api/productos/${id}`),
  categorias: () => api.get('/api/productos/categorias'),
};

export const ventasAPI = {
  crear: (data) => api.post('/api/ventas', data),
  listar: (params) => api.get('/api/ventas', { params }),
  obtener: (id) => api.get(`/api/ventas/${id}`),
};

export const clientesAPI = {
  listar: (params) => api.get('/api/clientes', { params }),
  obtener: (id) => api.get(`/api/clientes/${id}`),
  crear: (data) => api.post('/api/clientes', data),
  actualizar: (id, data) => api.put(`/api/clientes/${id}`, data),
  eliminar: (id) => api.delete(`/api/clientes/${id}`),
};

export const rutasAPI = {
  listar: (params) => api.get('/api/rutas', { params }),
  obtener: (id) => api.get(`/api/rutas/${id}`),
  crear: (data) => api.post('/api/rutas', data),
  actualizar: (id, data) => api.put(`/api/rutas/${id}`, data),
  eliminar: (id) => api.delete(`/api/rutas/${id}`),
};

export const dashboardAPI = {
  resumen: () => api.get('/api/dashboard/resumen'),
};

export const preventasAPI = {
  listar: (params) => api.get('/api/preventas', { params }),
  actualizarEstado: (id, estado) => api.patch(`/api/preventas/${id}/estado`, { estado }),
};

export const publicAPI = {
  catalogo: (slug) => api.get(`/api/public/catalogo/${slug}`),
  crearPreventa: (data) => api.post('/api/public/preventas', data),
};
