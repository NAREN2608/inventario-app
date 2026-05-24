# Inventario Pro

Aplicacion para tesis orientada a controlar ventas, inventario, clientes y rutas desde computador o celular. El proyecto esta dividido en frontend Next.js y backend Node.js con Prisma.

Para desarrollo local usa SQLite. Para uso real desde cualquier dispositivo y cualquier lugar, usa PostgreSQL y despliegue publico. Ver [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md).

## Modulos

- Administrador: dashboard, inventario, ventas, clientes y rutas.
- Empleado: nueva venta, consulta de clientes y consulta de rutas.

## Login de prueba

| Rol | Email | Contrasena |
| --- | --- | --- |
| Administrador | admin@empresa.com | admin123 |
| Empleado | juan@empresa.com | trabajador123 |

## Ejecutar

### Backend

```powershell
cd backend
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

El backend corre en `http://localhost:4000`.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

El frontend corre en `http://localhost:3000`.

Para que otros dispositivos de la misma red entren sin configurar el backend en cada celular, el frontend usa `/api` y Next.js redirige esas peticiones al backend local mediante `BACKEND_URL`.

En un celular o en otro PC conectado al mismo WiFi, abre:

```text
http://IP_DEL_PC:3000
```

Ejemplo:

```text
http://192.168.1.25:3000
```

Para ver la IP del PC:

```powershell
ipconfig
```

Busca la direccion IPv4 del adaptador WiFi.

## Notas importantes

- El empleado puede registrar ventas y consultar clientes/rutas.
- El administrador crea y edita productos, clientes y rutas.
- La venta descuenta automaticamente el stock.
- La app esta preparada como PWA para instalarse en Android/iPhone y abrir en modo app.
- Los iconos PWA estan en `frontend/public/icons`.
- Para abrir desde cualquier parte del mundo no se usa `localhost`; se necesita dominio/hosting y base de datos central.

## Estructura util

```text
inventario-app/
  backend/
    prisma/schema.prisma
    src/controllers/
    src/routes/
  frontend/
    public/
    src/app/
    src/components/
    src/lib/
```
